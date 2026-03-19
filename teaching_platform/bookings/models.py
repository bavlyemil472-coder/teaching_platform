from django.db import models
from users.models import User


class Booking(models.Model):

    student = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='student_bookings',
        limit_choices_to={'role': 'student'}
    )

    teacher = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='teacher_bookings',
        limit_choices_to={'role': 'teacher'}
    )

    date = models.DateField()
    time = models.TimeField()

    status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('confirmed', 'Confirmed'),
            ('completed', 'Completed'),
        ],
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['teacher', 'date', 'time'],
                name='unique_teacher_booking'
            ),
            models.UniqueConstraint(
                fields=['student', 'date', 'time'],
                name='unique_student_booking'
            )
        ]

    
    def __str__(self):
        return f"{self.student} booked {self.teacher} on {self.date} at {self.time}"

class PendingBooking(models.Model):

    student = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='student_pending_bookings'
    )

    teacher = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='teacher_pending_bookings'
    )

    date = models.DateField()
    time = models.TimeField()

    order_id = models.CharField(max_length=100)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student} -> {self.teacher}"