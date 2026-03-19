from rest_framework import serializers
from .models import User, TeacherProfile, Profile

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'profile_image', 'rating', 'teaching_hours', 'certificates', 'lessons_count']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            role=validated_data['role']
        )
        return user
class DashboardSerializer(serializers.Serializer):
    total_bookings = serializers.IntegerField()
    remaining_bookings = serializers.IntegerField()
    subscription_plan = serializers.CharField()
    subscription_end = serializers.DateField()
    upcoming_sessions = serializers.ListField()

class TeacherProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = TeacherProfile
        fields = '__all__'

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ["name", "phone"]