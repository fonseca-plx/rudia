from rest_framework import status, generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import (
    UsuarioRegistroSerializer,
    RudieroRegistroSerializer,
    ParceiroRegistroSerializer,
    UsuarioDetalheSerializer,
    RudieroDetalheSerializer,
    ParceiroDetalheSerializer,
)
from .models import Usuario, Rudiero, Parceiro


class RudieroRegistroView(generics.CreateAPIView):
    """
    Endpoint público para auto-cadastro de Rudieros
    POST /api/usuarios/rudieros/registro/
    """
    queryset = Rudiero.objects.all()
    serializer_class = RudieroRegistroSerializer
    permission_classes = [permissions.AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rudiero = serializer.save()
        
        return Response(
            {
                "message": "Rudiero cadastrado com sucesso!",
                "rudiero": RudieroDetalheSerializer(rudiero).data
            },
            status=status.HTTP_201_CREATED
        )


class ParceiroRegistroView(generics.CreateAPIView):
    """
    Endpoint público para cadastro de Parceiros
    POST /api/usuarios/parceiros/registro/
    """
    queryset = Parceiro.objects.all()
    serializer_class = ParceiroRegistroSerializer
    permission_classes = [permissions.AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        parceiro = serializer.save()
        
        return Response(
            {
                "message": "Cadastro realizado com sucesso! Sua proposta está em análise.",
                "parceiro": ParceiroDetalheSerializer(parceiro).data
            },
            status=status.HTTP_201_CREATED
        )


class UsuarioRegistroView(generics.CreateAPIView):
    """
    Endpoint para cadastro de Administradores e Moderadores (requer autenticação)
    POST /api/usuarios/registro/
    """
    queryset = Usuario.objects.all()
    serializer_class = UsuarioRegistroSerializer
    permission_classes = [permissions.IsAdminUser]  # Apenas admins podem criar
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        usuario = serializer.save()
        
        return Response(
            {
                "message": f"{usuario.get_tipo_usuario_display()} cadastrado com sucesso!",
                "usuario": UsuarioDetalheSerializer(usuario).data
            },
            status=status.HTTP_201_CREATED
        )
