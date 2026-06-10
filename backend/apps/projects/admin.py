from django.contrib import admin

from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("project_code", "project_name", "client", "company", "status", "city", "estimated_budget")
    list_filter = ("status", "project_type", "city")
    search_fields = ("project_code", "project_name", "client__full_name", "company__company_name", "city")
    autocomplete_fields = ("client", "company")
