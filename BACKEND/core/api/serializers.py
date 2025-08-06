from rest_framework import serializers
from core.models import Producto

class ProductoSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()  # Campo para la URL de la imagen
    class Meta:
        model = Producto
        fields = ['id', 'nombre', 'descripcion', 'precio', 'image_url', 'created_at', 'updated_at']  # Incluye image_url
        read_only_fields = ('created_at', 'updated_at') 
    
    def get_image_url(self, obj):
        return obj.get_image_url()  # Llama al método del modelo
    
