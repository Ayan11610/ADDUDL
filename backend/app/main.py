"""ADDS API: creates the FastAPI app, mounts the routers and limits CORS to the React app."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import (
    appointments,
    auth,
    dashboard,
    doctors,
    health,
    me,
    patients,
    scans,
    screening,
    users,
    verifications,
)
from app.core.config import get_settings
from app.core.errors import register_error_handlers

app = FastAPI(title="ADDS API")

# Error handlers first, so CORS (added last, outermost) also covers the 500 answer.
register_error_handlers(app)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[get_settings().frontend_origin],
    allow_methods=["*"],
    allow_headers=["Authorization", "Content-Type"],
)

app.include_router(health.router)
app.include_router(me.router)
app.include_router(auth.router)
app.include_router(verifications.router)
app.include_router(users.router)
app.include_router(dashboard.router)
app.include_router(screening.router)
app.include_router(scans.router)
app.include_router(doctors.router)
app.include_router(appointments.router)
app.include_router(patients.router)
