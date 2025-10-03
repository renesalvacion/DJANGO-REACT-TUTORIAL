# api/models.py
from django.db import models

class fruit(models.Model):
    image = models.ImageField(upload_to='fruits/', null=True)
    name = models.CharField(max_length=200, default="Unnamed")
    family = models.CharField(max_length=200, default="Unknown")
    category = models.CharField(max_length=200, null=True, blank=True)
    scientific = models.CharField(max_length=200, default="N/A")

    def __str__(self):
        return self.name
