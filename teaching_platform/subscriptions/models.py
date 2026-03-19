from django.db import models
from users.models import User
from datetime import timedelta
from django.utils import timezone

class SubscriptionPlan(models.Model):
    
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    duration_days = models.IntegerField()  
    max_bookings = models.IntegerField()   

    def __str__(self):
        return f"{self.name} - {self.price}$"


class UserSubscription(models.Model):
    
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='subscriptions'
    )
    plan = models.ForeignKey(
        SubscriptionPlan,
        on_delete=models.CASCADE
    )
    start_date = models.DateField(auto_now_add=True)
    end_date = models.DateField(blank=True, null=True)
    active = models.BooleanField(default=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user'],
                condition=models.Q(active=True),
                name='unique_active_subscription_per_user'
            )
        ]

    def save(self, *args, **kwargs):
        if not self.end_date:
            self.end_date = self.start_date + timedelta(days=self.plan.duration_days)
        super().save(*args, **kwargs)

    def is_expired(self):
       
        return self.end_date < timezone.now().date()

    def remaining_days(self):
        
        today = timezone.now().date()
        if self.is_expired():
            return 0
        return (self.end_date - today).days

    def __str__(self):
        return f"{self.user.username} - {self.plan.name} ({'Active' if self.active else 'Inactive'})"

class Payment(models.Model):

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    plan = models.ForeignKey(SubscriptionPlan, on_delete=models.CASCADE)

    order_id = models.CharField(max_length=100)
    amount = models.DecimalField(max_digits=8, decimal_places=2)

    success = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.order_id}"