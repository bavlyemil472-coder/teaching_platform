from django.urls import path
from .views import RegisterView, ProfileView, UpdateProfileView, LoginView, StudentDashboardView, TeacherListView, TeacherDetailView, TeacherDashboardView, PlatformStatsView
urlpatterns = [

    path('register/', RegisterView.as_view()),

    path('profile/', ProfileView.as_view()),

    path('login/', LoginView.as_view()),
    path('dashboard/', StudentDashboardView.as_view()),
    path('profile/update/', UpdateProfileView.as_view()),
    path('teachers/', TeacherListView.as_view()),
    path('teachers/<int:pk>/', TeacherDetailView.as_view()),
    path('teacher-dashboard/', TeacherDashboardView.as_view()),
    path('stats/', PlatformStatsView.as_view()),
]