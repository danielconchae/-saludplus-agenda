from django.contrib import admin
from .models import Cita

@admin.register(Cita)
class CitaAdmin(admin.ModelAdmin):
    list_display = ('paciente', 'medico', 'fecha_hora', 'estado')
    list_filter = ('estado', 'medico__especialidad')
    search_fields = ('paciente', 'medico__nombre')