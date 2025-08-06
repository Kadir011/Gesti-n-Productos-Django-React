from rest_framework import viewsets
from core.api.serializers import ProductoSerializer
from core.models import Producto

class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer


