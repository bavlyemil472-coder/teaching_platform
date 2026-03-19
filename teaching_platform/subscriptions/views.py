from django.shortcuts import render
from rest_framework import generics, status, serializers
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import SubscriptionPlan, UserSubscription ,Payment
from .serializers import SubscriptionPlanSerializer, UserSubscriptionSerializer
from datetime import timedelta
from django.utils import timezone
from .paymob import get_auth_token, create_order, get_payment_key
from django.conf import settings
from rest_framework.decorators import api_view
from bookings.models import PendingBooking, Booking

class SubscriptionPlanListView(generics.ListAPIView):
    queryset = SubscriptionPlan.objects.all()
    serializer_class = SubscriptionPlanSerializer

class SubscribePlanView(generics.GenericAPIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        user = request.user
        plan_id = request.data.get('plan')
        payment_method = request.data.get('payment_method')

        if not plan_id or not payment_method:
            return Response({"error": "بيانات ناقصة"}, status=400)

        try:
            plan = SubscriptionPlan.objects.get(id=plan_id)
        except SubscriptionPlan.DoesNotExist:
            return Response({"error": "الباقة غير موجودة"}, status=400)

        if payment_method == "card":
            integration_id = settings.PAYMOB_CARD_INTEGRATION_ID
        elif payment_method == "wallet":
            integration_id = settings.PAYMOB_WALLET_INTEGRATION_ID
        else:
            return Response({"error": "طريقة دفع غير صحيحة"}, status=400)

        token = get_auth_token()

        order = create_order(token, int(plan.price))
        order_id = order['id']

        Payment.objects.create(
            user=user,
            plan=plan,
            order_id=order_id,
            amount=plan.price
        )

        payment_token = get_payment_key(
            token,
            order_id,
            int(plan.price),
            integration_id
        )

        iframe_url = f"https://accept.paymob.com/api/acceptance/iframes/{settings.PAYMOB_IFRAME_ID}?payment_token={payment_token}"

        return Response({
            "payment_url": iframe_url
        })
class UserSubscriptionsView(generics.ListAPIView):
    
    serializer_class = UserSubscriptionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserSubscription.objects.filter(
            user=self.request.user
        ).order_by('-start_date')

class RenewSubscriptionView(generics.UpdateAPIView):
    
    serializer_class = UserSubscriptionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserSubscription.objects.filter(
            user=self.request.user,
            active=True,
            end_date__gte=timezone.now().date()
        )

    def update(self, request, *args, **kwargs):
        subscription = self.get_object()

        if subscription.end_date < timezone.now().date():
            return Response(
                {"error": "لا يمكن تجديد اشتراك منتهي"},
                status=400
            )

        new_end = subscription.end_date + timedelta(days=subscription.plan.duration_days)
        subscription.end_date = new_end
        subscription.save()

        serializer = self.get_serializer(subscription)
        return Response(serializer.data, status=status.HTTP_200_OK)

from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils import timezone
from datetime import timedelta

from .models import Payment, UserSubscription
from bookings.models import PendingBooking, Booking


@api_view(['POST'])
def paymob_webhook(request):

    data = request.data

    try:
        success = data['obj']['success']
        order_id = str(data['obj']['order']['id'])
    except KeyError:
        return Response({"error": "invalid data"}, status=400)

    try:
        payment = Payment.objects.get(order_id=order_id)
    except Payment.DoesNotExist:
        payment = None

    try:
        pending = PendingBooking.objects.get(order_id=order_id)
    except PendingBooking.DoesNotExist:
        pending = None

    if success:

        if payment:
            payment.success = True
            payment.save()

            user = payment.user
            plan = payment.plan

            UserSubscription.objects.filter(
                user=user,
                active=True
            ).update(active=False)

            start = timezone.now().date()
            end = start + timedelta(days=plan.duration_days)

            UserSubscription.objects.create(
                user=user,
                plan=plan,
                start_date=start,
                end_date=end,
                active=True
            )

            print("Subscription Activated ✅")

        if pending:
            Booking.objects.create(
                student=pending.student,
                teacher=pending.teacher,
                date=pending.date,
                time=pending.time,
                status='confirmed'
            )

            pending.delete()

            print("Booking Confirmed ✅")

    else:
        if payment:
            payment.success = False
            payment.save()

        if pending:
            pending.delete()

        print("Payment Failed ❌")

    return Response({"status": "received"})