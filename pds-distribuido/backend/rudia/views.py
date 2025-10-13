from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Roteiro, Rudiero
from .serializers import RoteiroSerializer, RudieroSerializer

# Permite que o rudiero seja visualizado ou editado.
class RudieroViewSet(viewsets.ModelViewSet):
    queryset = Rudiero.objects.all()
    serializer_class = RudieroSerializer
    permission_classes = [IsAuthenticated]

# Endpint que permite que os roteiros sejam criados visualizados ou criados
class RoteiroViewSet(viewsets.ModelViewSet):
    queryset = Roteiro.objects.all()
    serializer_class = RoteiroSerializer
    permission_classes = [IsAuthenticated]

    # retornar uma lista de todos os roteiros para o usuário autenticado.
    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'rudiero'):
            return Roteiro.objects.filter(rudiero=user.rudiero)
        # Retorna queryset vazio se não for Rudiero
        return Roteiro.objects.none() 

    # Associa o Rudiero logado ao novo roteiro sendo criado.
    def perform_create(self, serializer):
        serializer.save(rudiero=self.request.user.rudiero)