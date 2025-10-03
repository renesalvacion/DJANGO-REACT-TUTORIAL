# api/serializers.py
from rest_framework import serializers
from .models import fruit

class FruitSerializer(serializers.ModelSerializer):
    class Meta:
        model = fruit
        fields = "__all__"
