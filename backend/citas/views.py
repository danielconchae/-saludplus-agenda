from rest_framework.viewsets import ModelViewSet
from .models import Cita
from .serializers import CitaSerializer

class CitaViewSet(ModelViewSet):
    queryset = Cita.objects.select_related('medico').all()
    serializer_class = CitaSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params

        paciente = params.get('paciente')
        medico = params.get('medico')
        estado = params.get('estado')
        especialidad = params.get('especialidad')
        fecha_inicio = params.get('fecha_inicio')
        fecha_fin = params.get('fecha_fin')

        if paciente:
            queryset = queryset.filter(paciente__icontains=paciente)

        if medico:
            queryset = queryset.filter(medico__id=medico)

        if estado:
            queryset = queryset.filter(estado=estado)

        if especialidad:
            queryset = queryset.filter(medico__especialidad__icontains=especialidad)

        if fecha_inicio and fecha_fin:
            queryset = queryset.filter(fecha_hora__range=[fecha_inicio, fecha_fin])

        return queryset