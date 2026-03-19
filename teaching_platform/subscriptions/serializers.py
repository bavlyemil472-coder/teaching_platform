from rest_framework import serializers
from .models import SubscriptionPlan, UserSubscription


class SubscriptionPlanSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = SubscriptionPlan
        fields = '__all__'
        



class UserSubscriptionSerializer(serializers.ModelSerializer):
    """
    Serializer لربط المستخدم بالباقة.
    يحتوي على حماية من إنشاء اشتراك جديد لو المستخدم عنده اشتراك نشط
    ويحسب الأيام المتبقية تلقائيًا.
    """

    remaining_days = serializers.SerializerMethodField()

    class Meta:
        model = UserSubscription
        fields = '__all__' 
        read_only_fields = ['user', 'start_date', 'active', 'end_date']

   
    def get_remaining_days(self, obj):
        
        return obj.remaining_days()

    def validate(self, data):
        
        user = self.context['request'].user
        active_subscription = UserSubscription.objects.filter(user=user, active=True).first()
        if active_subscription:
            raise serializers.ValidationError("لديك اشتراك نشط بالفعل")
        return data

    
    def create(self, validated_data):
        
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)