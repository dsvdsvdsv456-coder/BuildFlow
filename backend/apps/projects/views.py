from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Project, ProjectStatus
from .serializers import ProjectSerializer


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.select_related("client", "company").all()
    serializer_class = ProjectSerializer

    @action(detail=False, methods=["get"], url_path=r"by-status/(?P<project_status>[^/.]+)")
    def by_status(self, request, project_status: str | None = None):
        normalized_status = (project_status or "").upper()
        valid_statuses = {choice.value for choice in ProjectStatus}

        if normalized_status not in valid_statuses:
            return Response(
                {"detail": "Invalid project status.", "valid_statuses": sorted(valid_statuses)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        projects = self.get_queryset().filter(status=normalized_status)
        serializer = self.get_serializer(projects, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"], url_path=r"by-client/(?P<client_id>[^/.]+)")
    def by_client(self, request, client_id: str | None = None):
        if not client_id or not client_id.isdigit():
            return Response(
                {"detail": "Invalid client id."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        projects = self.get_queryset().filter(client_id=client_id)
        serializer = self.get_serializer(projects, many=True)
        return Response(serializer.data)
