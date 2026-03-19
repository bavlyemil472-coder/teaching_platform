from rest_framework import serializers
from .models import Course, Lesson
from users.models import User


class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'video_url', 'order']

class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'profile_image']
    


class CourseSerializer(serializers.ModelSerializer):

    lessons = LessonSerializer(many=True, read_only=True)
    teacher = TeacherSerializer(read_only=True)
    class Meta:
        model = Course
        fields = [
            'id',
            'title',
            'description',
            'teacher',
            'image',
            'created_at',
            'lessons'
        ]