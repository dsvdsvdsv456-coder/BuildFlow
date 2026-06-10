from django.db import models


class AccountRole(models.TextChoices):
    ADMIN = "ADMIN", "Admin"
    CONTRACTOR = "CONTRACTOR", "Contractor"
    ESTIMATOR = "ESTIMATOR", "Estimator"
    STAFF = "STAFF", "Staff"


class Account(models.Model):
    full_name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=30, blank=True)
    role = models.CharField(max_length=20, choices=AccountRole.choices, default=AccountRole.CONTRACTOR)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["full_name"]

    def __str__(self) -> str:
        return f"{self.full_name} ({self.email})"
