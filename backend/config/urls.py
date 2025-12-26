from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from medicos.views import MedicoViewSet
from citas.views import CitaViewSet

router = DefaultRouter()
router.register(r'medicos', MedicoViewSet)
router.register(r'citas', CitaViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]