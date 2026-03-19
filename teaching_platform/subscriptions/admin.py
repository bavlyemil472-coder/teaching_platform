from django.contrib import admin
from .models import SubscriptionPlan, UserSubscription
from django.utils.html import format_html


@admin.register(SubscriptionPlan)
class SubscriptionPlanAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'duration_days', 'max_bookings']
    search_fields = ['name']
    ordering = ['price']


@admin.register(UserSubscription)
class UserSubscriptionAdmin(admin.ModelAdmin):
    list_display = ['user', 'plan', 'start_date', 'end_date', 'active', 'remaining_days_colored']
    list_filter = ['active', 'plan']
    search_fields = ['user__username', 'plan__name']
    ordering = ['-start_date']
    list_per_page = 20

    readonly_fields = ['start_date', 'end_date']

    def get_readonly_fields(self, request, obj=None):
        if obj:
            return self.readonly_fields + ['user', 'plan']
        return self.readonly_fields

    def remaining_days_colored(self, obj):
        days = obj.remaining_days()
        color = 'green' if days > 5 else 'orange' if days > 0 else 'red'
        return format_html(f'<span style="color:{color}; font-weight:bold;">{days} يوم</span>')

    remaining_days_colored.short_description = 'أيام متبقية'