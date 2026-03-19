from django.db import models
from users.models import User


class Course(models.Model):

    title = models.CharField(max_length=255)

    description = models.TextField()

    teacher = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        limit_choices_to={'role': 'teacher'}
    )

    image = models.ImageField(upload_to='courses/', null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Lesson(models.Model):

    course = models.ForeignKey(
        Course,
        on_delete=models.CASCADE,
        related_name='lessons'
    )

    title = models.CharField(max_length=255)

    video_url = models.URLField()

    order = models.IntegerField()

    def __str__(self):
        return self.title