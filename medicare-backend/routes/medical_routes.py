from utils.helpers import create_crud_blueprint
from models.MedicalRecord import MedicalRecord

medical_bp = create_crud_blueprint(
    "medical",
    MedicalRecord,
    "/api/medical-records"
)