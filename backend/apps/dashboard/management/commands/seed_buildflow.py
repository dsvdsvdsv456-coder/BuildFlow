from datetime import date
from decimal import Decimal

from django.core.management.base import BaseCommand

from apps.clients.models import Client
from apps.companies.models import Company
from apps.projects.models import Project


class Command(BaseCommand):
    help = "Seed BuildFlow with Phase 1 sample company, clients, and projects."

    def handle(self, *args, **options):
        company, _ = Company.objects.get_or_create(
            email="info@buildflow-demo.com",
            defaults={
                "company_name": "BuildFlow Contractors",
                "owner_name": "Amina Khan",
                "phone": "+92 300 0000000",
                "address": "Main Boulevard",
                "city": "Lahore",
                "country": "Pakistan",
                "tax_number": "BF-NTN-001",
            },
        )

        client_one, _ = Client.objects.get_or_create(
            email="client.one@example.com",
            defaults={
                "full_name": "Hassan Ahmed",
                "phone": "+92 311 1111111",
                "address": "DHA Phase 6",
                "city": "Lahore",
                "client_type": "INDIVIDUAL",
                "notes": "Residential construction lead.",
            },
        )
        client_two, _ = Client.objects.get_or_create(
            email="ops@northstar-dev.example",
            defaults={
                "full_name": "Northstar Developers",
                "phone": "+92 322 2222222",
                "address": "Business District",
                "city": "Islamabad",
                "client_type": "DEVELOPER",
                "notes": "Commercial project client.",
            },
        )

        Project.objects.get_or_create(
            project_code="BF-1001",
            defaults={
                "project_name": "Lakeview Residence",
                "description": "Phase 1 seeded residential project.",
                "client": client_one,
                "company": company,
                "location": "Lakeview Block",
                "city": "Lahore",
                "project_type": "RESIDENTIAL",
                "status": "ESTIMATION",
                "start_date": date.today(),
                "expected_end_date": date(date.today().year, 12, 31),
                "estimated_budget": Decimal("18500000.00"),
                "total_area": Decimal("5200.00"),
                "area_unit": "SQFT",
            },
        )
        Project.objects.get_or_create(
            project_code="BF-1002",
            defaults={
                "project_name": "Northstar Office Fitout",
                "description": "Phase 1 seeded commercial project.",
                "client": client_two,
                "company": company,
                "location": "Blue Area",
                "city": "Islamabad",
                "project_type": "COMMERCIAL",
                "status": "IN_PROGRESS",
                "start_date": date.today(),
                "estimated_budget": Decimal("9500000.00"),
                "actual_budget": Decimal("2100000.00"),
                "total_area": Decimal("18000.00"),
                "area_unit": "SQFT",
            },
        )

        self.stdout.write(self.style.SUCCESS("BuildFlow seed data created."))
