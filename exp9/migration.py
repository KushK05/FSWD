from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime
import psycopg2
from psycopg2.extras import execute_batch

# -----------------------------
MONGO_URI = "mongodb://localhost:27017/"
MONGO_DB_NAME = "2dmanim"   

POSTGRES_CONFIG = {
    "host": "localhost",
    "port": 5432,
    "dbname": "manim_migration",
    "user": "postgres",
    "password": "Kush"  
}

BATCH_SIZE = 500

def objectid_to_str(value):
    if value is None:
        return None
    if isinstance(value, ObjectId):
        return str(value)
    return str(value)

def safe_datetime(value):
    if value is None:
        return None
    if isinstance(value, datetime):
        return value
    return None

def safe_int(value, default=0):
    try:
        return int(value) if value is not None else default
    except Exception:
        return default

# -----------------------------
# TRANSFORMATIONS
# -----------------------------
def transform_user(doc):
    return {
        "id": objectid_to_str(doc.get("_id")),
        "email": doc.get("email"),
        "created_at": safe_datetime(doc.get("createdAt")),
        "credits": safe_int(doc.get("credits"), 0),
        "credits_reset_at": safe_datetime(doc.get("creditsResetAt")),
        "name": doc.get("name"),
        "password": doc.get("password"),
        "plan": doc.get("plan"),
        "stripe_customer_id": doc.get("stripeCustomerId"),
        "stripe_subscription_id": doc.get("stripeSubscriptionId"),
        "updated_at": safe_datetime(doc.get("updatedAt")),
    }

def transform_generation(doc):
    return {
        "id": objectid_to_str(doc.get("_id")),
        "user_id": objectid_to_str(doc.get("userId")),
        "prompt": doc.get("prompt"),
        "model": doc.get("model"),
        "manim_code": doc.get("manimCode"),
        "video_url": doc.get("videoUrl"),
        "status": doc.get("status"),
        "error": doc.get("error"),
        "created_at": safe_datetime(doc.get("createdAt")),
        "updated_at": safe_datetime(doc.get("updatedAt")),
        "version": safe_int(doc.get("__v"), 0),
    }

# -----------------------------
# SQL
# -----------------------------
USER_UPSERT_SQL = """
INSERT INTO users (
    id, email, created_at, credits, credits_reset_at,
    name, password, plan, stripe_customer_id,
    stripe_subscription_id, updated_at
)
VALUES (
    %(id)s, %(email)s, %(created_at)s, %(credits)s, %(credits_reset_at)s,
    %(name)s, %(password)s, %(plan)s, %(stripe_customer_id)s,
    %(stripe_subscription_id)s, %(updated_at)s
)
ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    created_at = EXCLUDED.created_at,
    credits = EXCLUDED.credits,
    credits_reset_at = EXCLUDED.credits_reset_at,
    name = EXCLUDED.name,
    password = EXCLUDED.password,
    plan = EXCLUDED.plan,
    stripe_customer_id = EXCLUDED.stripe_customer_id,
    stripe_subscription_id = EXCLUDED.stripe_subscription_id,
    updated_at = EXCLUDED.updated_at;
"""

GENERATION_UPSERT_SQL = """
INSERT INTO generations (
    id, user_id, prompt, model, manim_code, video_url,
    status, error, created_at, updated_at, version
)
VALUES (
    %(id)s, %(user_id)s, %(prompt)s, %(model)s, %(manim_code)s, %(video_url)s,
    %(status)s, %(error)s, %(created_at)s, %(updated_at)s, %(version)s
)
ON CONFLICT (id) DO UPDATE SET
    user_id = EXCLUDED.user_id,
    prompt = EXCLUDED.prompt,
    model = EXCLUDED.model,
    manim_code = EXCLUDED.manim_code,
    video_url = EXCLUDED.video_url,
    status = EXCLUDED.status,
    error = EXCLUDED.error,
    created_at = EXCLUDED.created_at,
    updated_at = EXCLUDED.updated_at,
    version = EXCLUDED.version;
"""


def migrate_users(mongo_db, pg_conn):
    users_collection = mongo_db["users"]
    cursor = users_collection.find({})
    batch = []
    count = 0

    with pg_conn.cursor() as cur:
        for doc in cursor:
            row = transform_user(doc)

            if not row["id"] or not row["email"]:
                print(f"Skipping invalid user document: {doc.get('_id')}")
                continue

            batch.append(row)

            if len(batch) >= BATCH_SIZE:
                execute_batch(cur, USER_UPSERT_SQL, batch)
                count += len(batch)
                print(f"Migrated users: {count}")
                batch.clear()

        if batch:
            execute_batch(cur, USER_UPSERT_SQL, batch)
            count += len(batch)
            print(f"Migrated users: {count}")

def migrate_generations(mongo_db, pg_conn):
    generations_collection = mongo_db["generations"]
    cursor = generations_collection.find({})
    batch = []
    count = 0

    with pg_conn.cursor() as cur:
        for doc in cursor:
            row = transform_generation(doc)

            if not row["id"] or not row["user_id"]:
                print(f"Skipping invalid generation document: {doc.get('_id')}")
                continue

            batch.append(row)

            if len(batch) >= BATCH_SIZE:
                execute_batch(cur, GENERATION_UPSERT_SQL, batch)
                count += len(batch)
                print(f"Migrated generations: {count}")
                batch.clear()

        if batch:
            execute_batch(cur, GENERATION_UPSERT_SQL, batch)
            count += len(batch)
            print(f"Migrated generations: {count}")

def main():
    mongo_client = None
    pg_conn = None

    try:
        mongo_client = MongoClient(MONGO_URI)
        mongo_db = mongo_client[MONGO_DB_NAME]

        pg_conn = psycopg2.connect(**POSTGRES_CONFIG)
        pg_conn.autocommit = False

        print("Starting migration...")

        migrate_users(mongo_db, pg_conn)
        migrate_generations(mongo_db, pg_conn)

        pg_conn.commit()
        print("Migration completed successfully.")

    except Exception as e:
        if pg_conn:
            pg_conn.rollback()
        print("Migration failed. Transaction rolled back.")
        print("Error:", str(e))

    finally:
        if pg_conn:
            pg_conn.close()
        if mongo_client:
            mongo_client.close()

if __name__ == "__main__":
    main()