from rest_framework import viewsets
from .models import *
from .serializers import *

class RudieroViewSet(viewsets.ModelViewSet):
    queryset = Rudiero.objects.all()
    serializer_class = RudieroSerializer
