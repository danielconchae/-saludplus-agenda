from rest_framework import serializers
from .models import Cita

class CitaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Cita
        fields = '__all__'

    def validate(self, data):
        medico = data.get('medico')
        fecha_hora = data.get('fecha_hora')

        if Cita.objects.filter(medico=medico, fecha_hora=fecha_hora).exists():
            raise serializers.ValidationError(
                "El médico ya tiene una cita registrada para esa fecha y hora."
            )

        return data