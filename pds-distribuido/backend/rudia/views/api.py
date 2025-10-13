from rest_framework import viewsets, status
from rest_framework.response import Response
from ..models import Rudiero, Servico, Roteiro
from ..serializers import RudieroSerializer, ServicoSerializer, RoteiroSerializer

# essa view servira para fazer
class RudieroViewSet(viewsets.ModelViewSet):
    queryset = Rudiero.objects.all()
    serializer_class = RudieroSerializer


class ServicoViewSet(viewsets.ModelViewSet):
    queryset = Servico.objects.get_published()[:10] # Obtém os 10 primeiros serviços publicados
    serializer_class = ServicoSerializer


# essa view servira para fazer um post de um novo roteiro
class RoteiroViewSet(viewsets.ModelViewSet):
    queryset = Roteiro.objects.all()
    serializer_class = RoteiroSerializer

    def cria_roteiro(self, request):
        # Lógica para criar um novo roteiro
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
# exemplo de funcionalidade de api views a baixo

# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from ..models import Parceiro
# from ..serializers import ParceiroSerializer

# @api_view(['GET'])
# def parceiros_api_list(request):
#     parceiros = Parceiro.objects.get_published()[:10] # Obtém os 10 primeiros parceiros publicados
#     serializer = ParceiroSerializer(instance=parceiros, many=True)
#     return Response({serializer.data})

# @api_view(['POST'])
# def parceiros_api_detail(request, pk):
#     parceiros = Parceiro.objects.get_published(pk=pk)[:10] # Obtém os 10 primeiros parceiros publicados
#     serializer = ParceiroSerializer(instance=parceiros, many=False)
#     return Response({serializer.data})