from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.engine import URL

db = SQLAlchemy()


def init_db(app):

    database_url = URL.create(
        drivername="mysql+pymysql",
        username="root",
        password="",
        host="localhost",
        port=3306,
        database="medicare"
    )

    app.config["SQLALCHEMY_DATABASE_URI"] = database_url
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)