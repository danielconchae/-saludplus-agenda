# SaludPlus - Agenda Médica (Angular + Django REST + Docker)

Plataforma web para:
- Listado de médicos y especialidades
- Registro de citas (paciente, médico, fecha/hora, estado)
- Validación de traslape (no permite dos citas para el mismo médico a la misma fecha/hora)
- Historial de citas con estados (CONFIRMADA, REALIZADA, CANCELADA)
- Búsqueda/filtrado de citas (paciente, médico, estado, especialidad, rango de fechas)
- Calendario simple con disponibilidad (reservadas vs disponibles)
- Alerta visual de citas próximas
- Estadísticas de citas por semana y por mes

## Tecnologías
- Frontend: Angular (standalone components) + Angular Material
- Backend: Django + Django REST Framework
- Contenedores: Docker + Docker Compose
- Control de versiones: Git (ramas feature/*)

---

## Estructura del repositorio
- `backend/` API Django REST (módulos: medicos, citas)
- `frontend/` App Angular
- `docker-compose.yml` Orquestación frontend + backend
- `backend/Dockerfile` Imagen para API
- `frontend/Dockerfile` Imagen para UI (Nginx)
- `frontend/nginx.conf` Proxy `/api/*` hacia backend

---

## Ejecución local (sin Docker)

### Backend
```bash
cd backend
python -m venv venv
# activar venv (Windows PowerShell)
.\venv\Scripts\Activate.ps1

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

API:

http://127.0.0.1:8000/api/medicos/

http://127.0.0.1:8000/api/citas/

SuperUsuario: Danie
Contraseña: solemne2



