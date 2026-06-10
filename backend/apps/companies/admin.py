from django.contrib import admin

from .models import Company


@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):
    list_display = ("company_name", "owner_name", "phone", "email", "city", "country")
    search_fields = ("company_name", "owner_name", "email", "phone", "city")
    list_filter = ("city", "country")
