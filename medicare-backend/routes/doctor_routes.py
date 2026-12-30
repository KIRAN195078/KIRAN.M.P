from utils.helpers import create_crud_blueprint
from models.Doctor import Doctor

doctors_bp = create_crud_blueprint(
    "doctors",
    Doctor,
    "/api/doctors"
)