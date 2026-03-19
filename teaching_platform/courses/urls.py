from django.urls import path
from .views import CourseListView, CourseDetailView, CourseLessonsView

urlpatterns = [

    path('', CourseListView.as_view()),

    path('<int:pk>/', CourseDetailView.as_view()),

    path('<int:course_id>/lessons/', CourseLessonsView.as_view()),
]