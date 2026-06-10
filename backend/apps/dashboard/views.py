from decimal import Decimal

from django.db.models import Count, Sum
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.clients.models import Client
from apps.projects.models import Project, ProjectStatus
from apps.projects.serializers import ProjectSerializer


def money_string(value: Decimal) -> str:
    return str(value.quantize(Decimal("0.01")))


class DashboardSummaryView(APIView):
    def get(self, request):
        active_statuses = [
            ProjectStatus.PLANNING,
            ProjectStatus.ESTIMATION,
            ProjectStatus.APPROVED,
            ProjectStatus.IN_PROGRESS,
            ProjectStatus.ON_HOLD,
        ]
        status_counts = {
            item["status"]: item["total"]
            for item in Project.objects.values("status").annotate(total=Count("id"))
        }
        estimated_total = Project.objects.aggregate(total=Sum("estimated_budget"))["total"] or Decimal("0.00")
        recent_projects = Project.objects.select_related("client", "company").order_by("-created_at")[:5]

        return Response(
            {
                "total_projects": Project.objects.count(),
                "active_projects": Project.objects.filter(status__in=active_statuses).count(),
                "completed_projects": Project.objects.filter(status=ProjectStatus.COMPLETED).count(),
                "total_clients": Client.objects.count(),
                "total_estimated_budget": money_string(estimated_total),
                "recent_projects": ProjectSerializer(recent_projects, many=True).data,
                "projects_by_status": {
                    status.value: status_counts.get(status.value, 0) for status in ProjectStatus
                },
            }
        )
