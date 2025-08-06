import os
import django
from django.core.management.base import BaseCommand
from decimal import Decimal

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

# Importar modelo 
from core.models import Producto

class Command(BaseCommand):
    help = 'Poblar la base de datos con datos de ejemplo para el modelo Producto.'

    def handle(self, *args, **options):
        self.stdout.write('Creando datos de ejemplo para Productos...')

        productos_data = [
            {
                'nombre': 'Laptop Ultrabook X1',
                'descripcion': 'Laptop ligera y potente con procesador de última generación y 16GB de RAM.',
                'precio': Decimal('1250.75'),
                'imagen': None
            },
            {
                'nombre': 'Teclado Mecánico RGB',
                'descripcion': 'Teclado gamer con switches mecánicos, iluminación RGB personalizable y reposamuñecas ergonómico.',
                'precio': Decimal('89.99'),
                'imagen': None
            },
            {
                'nombre': 'Monitor Curvo 27 pulgadas',
                'descripcion': 'Monitor QHD curvo de 27 pulgadas con tasa de refresco de 144Hz y tiempo de respuesta de 1ms.',
                'precio': Decimal('349.50'),
                'imagen': None
            },
            {
                'nombre': 'Mouse Inalámbrico Ergonómico',
                'descripcion': 'Mouse de alta precisión con diseño ergonómico, batería de larga duración y botones programables.',
                'precio': Decimal('45.00'),
                'imagen': None
            },
            {
                'nombre': 'Webcam Full HD 1080p',
                'descripcion': 'Webcam con resolución Full HD 1080p, micrófono incorporado y corrección automática de luz.',
                'precio': Decimal('29.95'),
                'imagen': None
            },
            {
                'nombre': 'Auriculares Gaming con Micrófono',
                'descripcion': 'Auriculares over-ear con sonido envolvente 7.1, micrófono retráctil con cancelación de ruido.',
                'precio': Decimal('75.20'),
                'imagen': None
            },
            {
                'nombre': 'Disco Duro Externo 2TB',
                'descripcion': 'Almacenamiento portátil de 2TB con conexión USB 3.0 para transferencias de alta velocidad.',
                'precio': Decimal('65.80'),
                'imagen': None
            },
            {
                'nombre': 'Impresora Multifuncional Inkjet',
                'descripcion': 'Impresora todo-en-uno con funciones de impresión, copiado y escaneo, conectividad Wi-Fi.',
                'precio': Decimal('120.00'),
                'imagen': None
            },
            {
                'nombre': 'Router Wi-Fi 6',
                'descripcion': 'Router de última generación con tecnología Wi-Fi 6 para velocidades ultrarrápidas y cobertura extendida.',
                'precio': Decimal('99.99'),
                'imagen': None
            },
            {
                'nombre': 'Tableta Gráfica Profesional',
                'descripcion': 'Tableta digitalizadora para artistas y diseñadores, con alta sensibilidad a la presión y lápiz sin batería.',
                'precio': Decimal('280.00'),
                'imagen': None
            },
        ]

        for prod_data in productos_data:
            producto, created = Producto.objects.get_or_create(
                nombre=prod_data['nombre'],
                defaults={
                    'descripcion': prod_data['descripcion'],
                    'precio': prod_data['precio'],
                    'imagen': prod_data['imagen']
                }
            )
            if not created:
                self.stdout.write(f'Producto ya existe: {prod_data["nombre"]}. Saltando.')

            self.stdout.write(f'✓ Producto creado: {prod_data["nombre"]}')

        # Resumen de datos creados
        self.stdout.write(self.style.SUCCESS('\n' + '='*50))
        self.stdout.write(self.style.SUCCESS('RESUMEN DE DATOS CREADOS:'))
        self.stdout.write(self.style.SUCCESS('='*50))
        self.stdout.write(f'✓ Productos: {Producto.objects.count()}')
        self.stdout.write(self.style.SUCCESS('='*50))
        self.stdout.write(self.style.SUCCESS('¡Datos de Producto creados exitosamente!'))


# Si ejecutas el script directamente (no como comando de Django)
if __name__ == '__main__':
    command = Command()
    command.handle() 

