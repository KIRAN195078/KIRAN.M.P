from utils.helpers import create_crud_blueprint
from models.Admin import Admin

admin_bp = create_crud_blueprint(
    "admin",
    Admin,
    "/api/admin"
)