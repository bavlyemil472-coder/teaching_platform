from django.shortcuts import render
from rest_framework import generics
from .models import User, TeacherProfile
from .sreializers import UserSerializer, RegisterSerializer, DashboardSerializer, TeacherProfileSerializer, ProfileSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from bookings.models import Booking
from subscriptions.models import UserSubscription
from datetime import date

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

    def get(self, request):
        profile, created = Profile.objects.get_or_create(user=request.user)
        serializer = ProfileSerializer(profile)
        return Response(serializer.data)

    def post(self, request):
        profile, created = Profile.objects.get_or_create(user=request.user)

        serializer = ProfileSerializer(profile, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)
class CustomTokenSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):

        token = super().get_token(user)

        token['username'] = user.username
        token['role'] = user.role

        return token
class LoginView(TokenObtainPairView):

    serializer_class = CustomTokenSerializer
class UpdateProfileView(generics.UpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user
class StudentDashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        if user.role != 'student':
            return Response({"error": "فقط الطلاب لديهم Dashboard"}, status=403)

        subscription = UserSubscription.objects.filter(
            user=user,
            active=True,
            end_date__gte=date.today()
        ).order_by('-start_date').first()

        if subscription:
            plan_name = subscription.plan.name
            end_date = subscription.end_date
            max_bookings = subscription.plan.max_bookings
            is_active = True
        else:
            plan_name = None
            end_date = None
            max_bookings = 0
            is_active = False

        total_bookings = Booking.objects.filter(
            student=user,
            date__gte=date.today()
        ).count()

        remaining = max_bookings - total_bookings
        if remaining < 0:
            remaining = 0

        upcoming = Booking.objects.filter(
            student=user,
            date__gte=date.today(),
            status='confirmed'
        ).order_by('date', 'time')[:5]

        upcoming_data = [
            {
                "teacher": b.teacher.username,
                "date": b.date,
                "time": b.time,
                "status": b.status
            }
            for b in upcoming
        ]

        return Response({
            "total_bookings": total_bookings,
            "remaining_bookings": remaining,
            "subscription_plan": plan_name,
            "subscription_end": end_date,
            "subscription_active": is_active,
            "upcoming_sessions": upcoming_data
        })

class TeacherListView(generics.ListAPIView):
    queryset = TeacherProfile.objects.all()
    serializer_class = TeacherProfileSerializer


class TeacherDetailView(generics.RetrieveAPIView):
    queryset = TeacherProfile.objects.all()
    serializer_class = TeacherProfileSerializer

class TeacherDashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        if user.role != 'teacher':
            return Response({"error": "فقط المعلمين لديهم Dashboard"}, status=403)

        total_sessions = Booking.objects.filter(
            teacher=user,
            status='confirmed'
        ).count()

        total_students = Booking.objects.filter(
            teacher=user,
            status='confirmed'
        ).values('student').distinct().count()

        try:
            price = user.teacherprofile.price_per_hour
        except:
            price = 0

        earnings = total_sessions * price

        upcoming = Booking.objects.filter(
            teacher=user,
            date__gte=date.today(),
            status='confirmed'
        ).order_by('date', 'time')[:5]

        upcoming_data = [
            {
                "student": b.student.username,
                "date": b.date,
                "time": b.time,
                "status": b.status
            }
            for b in upcoming
        ]

        return Response({
            "total_sessions": total_sessions,
            "total_students": total_students,
            "earnings": earnings,
            "upcoming_sessions": upcoming_data
        })

class PlatformStatsView(APIView):

    def get(self, request):

        teachers = User.objects.filter(role='teacher').count()
        students = User.objects.filter(role='student').count()
        bookings = Booking.objects.count()

        return Response({
            "teachers": teachers,
            "students": students,
            "sessions": bookings,
            "rating": 4.9
        })