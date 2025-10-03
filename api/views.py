from django.http import JsonResponse
from .models import fruit
from .serializers import FruitSerializer

from rest_framework.decorators import api_view
from rest_framework.response import Response

from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser

from drf_yasg import openapi

from drf_yasg.utils import swagger_auto_schema

@swagger_auto_schema(
    method="post",
    request_body=FruitSerializer,
    manual_parameters=[
            openapi.Parameter(
                name="image",
                in_=openapi.IN_FORM,
                type=openapi.TYPE_FILE,
                
            )
    ],
    responses={201:"Created", 400:"Bad Request"}
)


@api_view(["POST"])
@parser_classes([MultiPartParser, FormParser])
def sendFruits(request):
    serializer = FruitSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({
            "message": "Fruit added successfully!",
            "data": serializer.data
        }, status=201)
    return Response(serializer.errors, status=400)
