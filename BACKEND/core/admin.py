from django.contrib import admin
from core.models import Producto 

class ProductoAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'descripcion', 'precio', 'imagen', 'created_at', 'updated_at')
    list_filter = ('created_at', 'updated_at')
    search_fields = ('nombre', 'descripcion', 'precio', 'imagen')
    ordering = ('nombre',)

admin.site.register(Producto, ProductoAdmin)

