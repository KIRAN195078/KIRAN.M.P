from sqlalchemy import MetaData, Table
from config.database import db


def get_table(table_name):

    metadata = MetaData()

    return Table(
        table_name,
        metadata,
        autoload_with=db.engine
    )