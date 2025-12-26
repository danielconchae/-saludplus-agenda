from django.db import models
from django.core.exceptions import ValidationError
from medicos.models import Medico


class Cita(models.Model):

    ESTADO_CHOICES = [
        ('CONFIRMADA', 'Confirmada'),
        ('REALIZADA', 'Realizada'),
        ('CANCELADA', 'Cancelada'),
    ]

    paciente = models.CharField(max_length=100)
    medico = models.ForeignKey(Medico, on_delete=models.CASCADE, related_name='citas')
    fecha_hora = models.DateTimeField()
    estado = models.CharField(
        max_length=20,
        choices=ESTADO_CHOICES,
        default='CONFIRMADA'
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['medico', 'fecha_hora'],
                name='unique_cita_por_medico_y_hora'
            )
        ]

    def clean(self):
        # Validación
        qs = Cita.objects.filter(medico=self.medico, fecha_hora=self.fecha_hora).exclude(pk=self.pk)
        if qs.exists():
            raise ValidationError("Ya existe una cita para este médico en esa fecha y hora.")

    def save(self, *args, **kwargs):
        self.full_clean()
        return super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.paciente} - {self.medico.nombre} - {self.fecha_hora} ({self.estado})"
