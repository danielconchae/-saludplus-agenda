from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from django.utils import timezone
from datetime import timedelta
from django.db.models import Count
from django.db.models.functions import TruncWeek, TruncMonth

from .models import Cita
from .serializers import CitaSerializer


class CitaViewSet(viewsets.ModelViewSet):
    queryset = Cita.objects.all().order_by("-fecha_hora")
    serializer_class = CitaSerializer

    def get_queryset(self):
        qs = super().get_queryset()

        paciente = self.request.query_params.get("paciente")
        medico = self.request.query_params.get("medico")
        estado = self.request.query_params.get("estado")
        especialidad = self.request.query_params.get("especialidad")
        fecha_inicio = self.request.query_params.get("fecha_inicio")
        fecha_fin = self.request.query_params.get("fecha_fin")

        if paciente:
            qs = qs.filter(paciente__icontains=paciente)
        if medico:
            qs = qs.filter(medico_id=medico)
        if estado:
            qs = qs.filter(estado=estado)
        if especialidad:
            qs = qs.filter(medico__especialidad__icontains=especialidad)
        if fecha_inicio:
            qs = qs.filter(fecha_hora__gte=fecha_inicio)
        if fecha_fin:
            qs = qs.filter(fecha_hora__lte=fecha_fin)

        return qs

    @action(detail=False, methods=["get"])
    def proximas(self, request):
        horas = int(request.query_params.get("horas", "24"))
        now = timezone.now()
        to = now + timedelta(hours=horas)

        qs = (
            Cita.objects
            .filter(fecha_hora__gte=now, fecha_hora__lte=to)
            .exclude(estado="CANCELADA")
            .order_by("fecha_hora")
        )
        return Response(CitaSerializer(qs, many=True).data)

    @action(detail=False, methods=["get"])
    def stats(self, request):
        qs = Cita.objects.exclude(estado="CANCELADA")

        by_week = (
            qs.annotate(w=TruncWeek("fecha_hora"))
              .values("w").annotate(total=Count("id"))
              .order_by("w")
        )
        by_month = (
            qs.annotate(m=TruncMonth("fecha_hora"))
              .values("m").annotate(total=Count("id"))
              .order_by("m")
        )

        return Response({
            "by_week": list(by_week),
            "by_month": list(by_month),
        })