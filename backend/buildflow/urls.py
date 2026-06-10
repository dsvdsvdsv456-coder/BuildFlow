from django.contrib import admin
from django.urls import include, path
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.routers import DefaultRouter

from apps.clients.views import ClientViewSet
from apps.companies.views import CompanyViewSet
from apps.dashboard.views import DashboardSummaryView
from apps.projects.views import ProjectViewSet

router = DefaultRouter()
router.register("companies", CompanyViewSet, basename="company")
router.register("clients", ClientViewSet, basename="client")
router.register("projects", ProjectViewSet, basename="project")


@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):
    return Response({"status": "ok", "service": "BuildFlow API"})


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", health_check, name="health-check"),
    path("api/dashboard/summary/", DashboardSummaryView.as_view(), name="dashboard-summary"),
    path("api/", include(router.urls)),
]
