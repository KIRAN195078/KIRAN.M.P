from utils.helpers import create_crud_blueprint
from models.Billing import Billing

billing_bp = create_crud_blueprint(
    "billing",
    Billing,
    "/api/billing"
)