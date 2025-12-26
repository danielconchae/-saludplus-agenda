from django.utils import timezone
from django.db.models import Count
from django.db.models.functions import TruncWeek, TruncMonth
from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Cita
from .serializers import CitaSerializer


class CitaViewSet(ModelViewSet):
    queryset = Cita.objects.select_related('medico').all().order_by('-fecha_hora')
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

        # Rango de fechas: se recomienda enviar ISO (YYYY-MM-DD o ISO datetime)
        if fecha_inicio and fecha_fin:
            queryset = queryset.filter(fecha_hora__range=[fecha_inicio, fecha_fin])

        return queryset

    @action(detail=False, methods=['get'])
    def proximas(self, request):
        """
        Retorna citas próximas dentro de N horas (default 24).
        Ejemplo: /api/citas/proximas/?horas=24
        """
        horas = int(request.query_params.get('horas', 24))
        ahora = timezone.now()
        limite = ahora + timezone.timedelta(hours=horas)

        citas = Cita.objects.select_related('medico').filter(
            fecha_hora__gte=ahora,
            fecha_hora__lte=limite
        ).order_by('fecha_hora')

        data = CitaSerializer(citas, many=True).data
        return Response({
            "horas": horas,
            "total": len(data),
            "citas": data
        })

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """
        Estadísticas: cantidad de citas por semana y por mes.
        Retorna dos arreglos: weekly y monthly.
        """
        qs = Cita.objects.all()

        weekly = (
            qs.annotate(week=TruncWeek('fecha_hora'))
              .values('week')
              .annotate(total=Count('id'))
              .order_by('week')
        )

        monthly = (
            qs.annotate(month=TruncMonth('fecha_hora'))
              .values('month')
              .annotate(total=Count('id'))
              .order_by('month')
        )

        # Convertimos datetimes a string ISO para que Angular los consuma fácil
        weekly_out = [{"week": item["week"].date().isoformat() if item["week"] else None, "total": item["total"]} for item in weekly]
        monthly_out = [{"month": item["month"].date().isoformat() if item["month"] else None, "total": item["total"]} for item in monthly]

        return Response({
            "weekly": weekly_out,
            "monthly": monthly_out
        })