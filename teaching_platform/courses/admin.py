from django.contrib import admin
from .models import Course, Lesson


class LessonInline(admin.TabularInline):
    model = Lesson
    extra = 1


class CourseAdmin(admin.ModelAdmin):
    list_display = ['title', 'teacher', 'created_at']
    search_fields = ['title']
    list_filter = ['created_at']
    inlines = [LessonInline]


admin.site.register(Course, CourseAdmin)

class LessonAdmin(admin.ModelAdmin):
    list_display = ['title', 'course', 'order']
    list_filter = ['course']
    search_fields = ['title']

admin.site.register(Lesson, LessonAdmin)