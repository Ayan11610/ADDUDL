"""Creates the private Storage bucket for MRI files (module 11), or makes sure it is private.

Run from backend/: python -m app.scripts.setup_storage
"""
from app.core.config import get_settings
from app.core.supabase import supabase_client


def main() -> None:
    bucket = get_settings().storage_bucket
    with supabase_client() as client:
        existing = client.get(f"/storage/v1/bucket/{bucket}")
        if existing.status_code == 200:
            # Images are only served through the backend after an ownership check, never by public URL.
            client.put(f"/storage/v1/bucket/{bucket}", json={"public": False}).raise_for_status()
            print(f"Bucket '{bucket}' exists and is private.")
            return
        client.post("/storage/v1/bucket", json={"id": bucket, "name": bucket, "public": False}).raise_for_status()
        print(f"Created private bucket '{bucket}'.")


if __name__ == "__main__":
    main()
