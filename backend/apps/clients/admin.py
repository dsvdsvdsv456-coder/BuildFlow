from django.contrib import admin

from .models import Client


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ("full_name", "phone", "email", "city", "client_type")
    list_filter = ("client_type", "city")
    search_fields = ("full_name", "phone", "email", "city")
