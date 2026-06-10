from rest_framework import serializers

from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    client_name = serializers.CharField(source="client.full_name", read_only=True)
    company_name = serializers.CharField(source="company.company_name", read_only=True)

    class Meta:
        model = Project
        fields = (
            "id",
            "project_name",
            "project_code",
            "description",
            "client",
            "client_name",
            "company",
            "company_name",
            "location",
            "city",
            "project_type",
            "status",
            "start_date",
            "expected_end_date",
            "estimated_budget",
            "actual_budget",
            "total_area",
            "area_unit",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "client_name", "company_name", "created_at", "updated_at")
