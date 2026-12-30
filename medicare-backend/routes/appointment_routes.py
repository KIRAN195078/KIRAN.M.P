from utils.helpers import create_crud_blueprint
from models.Appointment import Appointment

appointments_bp = create_crud_blueprint(
    "appointments",
    Appointment,
    "/api/appointments"
)