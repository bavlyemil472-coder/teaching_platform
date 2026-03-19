from django.contrib import admin
from django.utils.html import format_html
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):

    list_display = [
        'student',
        'teacher',
        'date',
        'time',
        'colored_status',
        'created_at'
    ]

    list_filter = ['status', 'date', 'teacher']

    search_fields = ['student__username', 'teacher__username']

    ordering = ['-created_at']

    list_per_page = 20

    def get_readonly_fields(self, request, obj=None):
        if obj:  
            return ['student', 'teacher']
        return []

    def colored_status(self, obj):
        color = 'orange'

        if obj.status == 'confirmed':
            color = 'green'
        elif obj.status == 'completed':
            color = 'blue'

        return format_html(
            f'<span style="color: {color}; font-weight: bold;">{obj.status}</span>'
        )

    colored_status.short_description = 'Status'