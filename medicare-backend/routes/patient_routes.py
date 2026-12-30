from utils.helpers import create_crud_blueprint
from models.Patient import Patient

patients_bp = create_crud_blueprint(
    "patients",
    Patient,
    "/api/patients"
)