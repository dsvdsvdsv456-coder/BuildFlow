from django.db import models


class ProjectType(models.TextChoices):
    RESIDENTIAL = "RESIDENTIAL", "Residential"
    COMMERCIAL = "COMMERCIAL", "Commercial"
    INDUSTRIAL = "INDUSTRIAL", "Industrial"
    ROAD = "ROAD", "Road"
    INFRASTRUCTURE = "INFRASTRUCTURE", "Infrastructure"
    RENOVATION = "RENOVATION", "Renovation"
    OTHER = "OTHER", "Other"


class ProjectStatus(models.TextChoices):
    PLANNING = "PLANNING", "Planning"
    ESTIMATION = "ESTIMATION", "Estimation"
    APPROVED = "APPROVED", "Approved"
    IN_PROGRESS = "IN_PROGRESS", "In Progress"
    ON_HOLD = "ON_HOLD", "On Hold"
    COMPLETED = "COMPLETED", "Completed"
    CANCELLED = "CANCELLED", "Cancelled"


class AreaUnit(models.TextChoices):
    SQFT = "SQFT", "Square feet"
    SQM = "SQM", "Square meters"
    MARLA = "MARLA", "Marla"
    KANAL = "KANAL", "Kanal"
    ACRE = "ACRE", "Acre"


class Project(models.Model):
    project_name = models.CharField(max_length=180)
    project_code = models.CharField(max_length=60, unique=True)
    description = models.TextField(blank=True)
    client = models.ForeignKey("clients.Client", related_name="projects", on_delete=models.PROTECT)
    company = models.ForeignKey("companies.Company", related_name="projects", on_delete=models.PROTECT)
    location = models.CharField(max_length=220, blank=True)
    city = models.CharField(max_length=100, blank=True)
    project_type = models.CharField(max_length=20, choices=ProjectType.choices, default=ProjectType.RESIDENTIAL)
    status = models.CharField(max_length=20, choices=ProjectStatus.choices, default=ProjectStatus.PLANNING)
    start_date = models.DateField(null=True, blank=True)
    expected_end_date = models.DateField(null=True, blank=True)
    estimated_budget = models.DecimalField(max_digits=14, decimal_places=2, null=True, blank=True)
    actual_budget = models.DecimalField(max_digits=14, decimal_places=2, null=True, blank=True)
    total_area = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    area_unit = models.CharField(max_length=20, choices=AreaUnit.choices, default=AreaUnit.SQFT)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.project_code} - {self.project_name}"
