"""Response schema for the signed-in user (User in class diagram 5.3)."""
from datetime import datetime

from pydantic import BaseModel, ConfigDict


class MeOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    user_id: str
    full_name: str
    email: str
    role: str
    account_status: str
    created_at: datetime
