from rest_framework import serializers
from .models import Booking
from subscriptions.models import UserSubscription
from datetime import date


class BookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['student', 'status']

    def validate(self, data):

        request = self.context['request']
        user = request.user

        if user.role != 'student':
            raise serializers.ValidationError("فقط الطلاب يمكنهم الحجز")

        teacher = data.get('teacher')
        date = data.get('date')
        time = data.get('time')

        from datetime import datetime
        booking_datetime = datetime.combine(date, time)

        if booking_datetime <= datetime.now():
            raise serializers.ValidationError("لا يمكن الحجز في وقت سابق")

        if teacher.role != 'teacher':
            raise serializers.ValidationError("يجب اختيار معلم صحيح")

        if Booking.objects.filter(
            teacher=teacher,
            date=date,
            time=time
        ).exists():
            raise serializers.ValidationError("المعلم محجوز في هذا الوقت")

        return data