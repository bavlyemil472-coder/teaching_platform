from django.urls import path
from .views import SubscriptionPlanListView, SubscribePlanView, UserSubscriptionsView ,paymob_webhook

urlpatterns = [
    path('plans/', SubscriptionPlanListView.as_view()),
    path('subscribe/', SubscribePlanView.as_view()),
    path('my-subscriptions/', UserSubscriptionsView.as_view()),
    path('webhook/', paymob_webhook),
    
]