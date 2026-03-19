from django.urls import path
from .views import CreateBookingView, StudentBookingsView, TeacherBookingsView, MyBookingsView , StartBookingPaymentView

urlpatterns = [

    path('create/', CreateBookingView.as_view()),
    path('my/', MyBookingsView.as_view()),
    path('student/', StudentBookingsView.as_view()),
    path('teacher/', TeacherBookingsView.as_view()),
    path('start-payment/', StartBookingPaymentView.as_view()),
]