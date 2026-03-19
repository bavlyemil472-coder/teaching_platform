from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import Booking , PendingBooking
from .serializers import BookingSerializer
from rest_framework import permissions

class CreateBookingView(generics.CreateAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

class StudentBookingsView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(student=self.request.user)

class TeacherBookingsView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(teacher=self.request.user)


class IsOwnerOrTeacher(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.student == request.user or obj.teacher == request.user

class MyBookingsView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            student=self.request.user
        ).order_by('-date')

class StartBookingPaymentView(generics.GenericAPIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        user = request.user
        teacher_id = request.data.get('teacher')
        date = request.data.get('date')
        time = request.data.get('time')

        if not all([teacher_id, date, time]):
            return Response({"error": "بيانات ناقصة"}, status=400)

        try:
            teacher = User.objects.get(id=teacher_id, role='teacher')
        except User.DoesNotExist:
            return Response({"error": "المعلم غير موجود"}, status=400)

        price = teacher.teacherprofile.price_per_hour

        token = get_auth_token()
        order = create_order(token, int(price))
        order_id = order['id']

        PendingBooking.objects.create(
            student=user,
            teacher=teacher,
            date=date,
            time=time,
            order_id=order_id
        )

        payment_token = get_payment_key(
            token,
            order_id,
            int(price),
            settings.PAYMOB_CARD_INTEGRATION_ID
        )

        iframe_url = f"https://accept.paymob.com/api/acceptance/iframes/{settings.PAYMOB_IFRAME_ID}?payment_token={payment_token}"

        return Response({
            "payment_url": iframe_url
        })

