
from flask import Blueprint, request, jsonify
from sqlalchemy import select, insert, update, delete
from datetime import date, datetime
from decimal import Decimal

from config.database import db


def serialize_row(row):
    result = dict(row)

    for key, value in result.items():

        if isinstance(value, (date, datetime)):
            result[key] = value.isoformat()

        elif isinstance(value, Decimal):
            result[key] = float(value)

        elif isinstance(value, bytes):
            result[key] = value.decode("utf-8", errors="replace")

    return result


def create_crud_blueprint(name, table_function, url):

    bp = Blueprint(name, __name__, url_prefix=url)

    @bp.route("/", methods=["GET"])
    def get_all():
        try:
            table = table_function()

            with db.engine.connect() as connection:
                result = connection.execute(select(table))
                rows = [serialize_row(r._mapping) for r in result]

            return jsonify({"status": "success", "data": rows})

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @bp.route("/<record_id>", methods=["GET"])
    def get_one(record_id):
        try:
            table = table_function()

            if len(table.primary_key.columns) != 1:
                return jsonify({"error": "Single primary key required"}), 400

            pk = list(table.primary_key.columns)[0]

            with db.engine.connect() as connection:
                result = connection.execute(
                    select(table).where(pk == record_id)
                )
                row = result.first()

            if row is None:
                return jsonify({"message": "Record not found"}), 404

            return jsonify({
                "status": "success",
                "data": serialize_row(row._mapping)
            })

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @bp.route("/", methods=["POST"])
    def create():
        try:
            table = table_function()
            data = request.get_json(silent=True)

            if not isinstance(data, dict) or not data:
                return jsonify({"error": "Valid JSON required"}), 400

            allowed = set(table.columns.keys())
            data = {k: v for k, v in data.items() if k in allowed}

            if not data:
                return jsonify({"error": "No valid columns supplied"}), 400

            with db.engine.begin() as connection:
                result = connection.execute(
                    insert(table).values(**data)
                )
                new_id = result.inserted_primary_key

            return jsonify({
                "status": "success",
                "message": "Created successfully",
                "id": list(new_id) if new_id else None
            }), 201

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @bp.route("/<record_id>", methods=["PUT"])
    def update_record(record_id):
        try:
            table = table_function()

            if len(table.primary_key.columns) != 1:
                return jsonify({"error": "Single primary key required"}), 400

            pk = list(table.primary_key.columns)[0]
            data = request.get_json(silent=True)

            if not isinstance(data, dict):
                return jsonify({"error": "Valid JSON required"}), 400

            allowed = set(table.columns.keys()) - {pk.name}
            data = {k: v for k, v in data.items() if k in allowed}

            if not data:
                return jsonify({"error": "No valid fields supplied"}), 400

            with db.engine.begin() as connection:
                result = connection.execute(
                    update(table).where(pk == record_id).values(**data)
                )

            if result.rowcount == 0:
                return jsonify({"message": "Record not found"}), 404

            return jsonify({
                "status": "success",
                "message": "Updated successfully"
            })

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @bp.route("/<record_id>", methods=["DELETE"])
    def delete_record(record_id):
        try:
            table = table_function()

            if len(table.primary_key.columns) != 1:
                return jsonify({"error": "Single primary key required"}), 400

            pk = list(table.primary_key.columns)[0]

            with db.engine.begin() as connection:
                result = connection.execute(
                    delete(table).where(pk == record_id)
                )

            if result.rowcount == 0:
                return jsonify({"message": "Record not found"}), 404

            return jsonify({
                "status": "success",
                "message": "Deleted successfully"
            })

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    return bp
