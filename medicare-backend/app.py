from flask import Flask, jsonify
from flask_cors import CORS
from sqlalchemy import text

from config.database import db, init_db

from routes.patient_routes import patients_bp
from routes.doctor_routes import doctors_bp
from routes.appointment_routes import appointments_bp
from routes.billing_routes import billing_bp
from routes.medical_routes import medical_bp
from routes.admin_routes import admin_bp


app = Flask(__name__)

CORS(app)

# Database connection
init_db(app)

# Register all routes
app.register_blueprint(patients_bp)
app.register_blueprint(doctors_bp)
app.register_blueprint(appointments_bp)
app.register_blueprint(billing_bp)
app.register_blueprint(medical_bp)
app.register_blueprint(admin_bp)


@app.route("/")
def home():
    return jsonify({
        "status": "success",
        "message": "MEDICARE Hospital Management System Backend Running"
    })


@app.route("/test-db")
def test_db():

    try:
        with db.engine.connect() as connection:
            result = connection.execute(
                text("SELECT DATABASE()")
            )

            database = result.scalar()

        return jsonify({
            "status": "success",
            "message": "Database connected successfully",
            "database": database
        })

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)