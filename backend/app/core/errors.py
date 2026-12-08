"""API error shape from docs/CONVENTIONS.md: {"detail": "...", "code": "..."} with the right status."""
import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

# Messages for input that never reached a field rule (missing or of the wrong type).
_FALLBACK = {
    "missing": "Required",
    "int_parsing": "Enter a number",
    "int_type": "Enter a number",
    "extra_forbidden": "This field cannot be changed",
}


logger = logging.getLogger(__name__)


class ApiError(Exception):
    def __init__(self, status_code: int, code: str, detail: str, fields: dict[str, str] | None = None):
        self.status_code = status_code
        self.code = code
        self.detail = detail
        self.fields = fields


def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(ApiError)
    async def handle_api_error(_: Request, exc: ApiError) -> JSONResponse:
        headers = {"WWW-Authenticate": "Bearer"} if exc.status_code == 401 else None
        content = {"detail": exc.detail, "code": exc.code}
        if exc.fields:
            content["fields"] = exc.fields
        return JSONResponse(status_code=exc.status_code, content=content, headers=headers)

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
        # One message per field so the form can show it under that field (AUTH-11).
        fields = {}
        for error in exc.errors():
            name = str(error["loc"][-1])
            message = error.get("ctx", {}).get("error") or _FALLBACK.get(error["type"], error["msg"])
            fields.setdefault(name, str(message))
        return JSONResponse(
            status_code=422,
            content={"detail": "Check the highlighted fields.", "code": "VALIDATION_ERROR", "fields": fields},
        )

    # An unexpected failure answers 500 in the same shape. Caught here rather than by an exception
    # handler so the response still passes through CORS (added after this in main.py) and the
    # browser can read it; the app then shows ERR-04 (F15).
    @app.middleware("http")
    async def handle_server_error(request: Request, call_next):
        try:
            return await call_next(request)
        except Exception:
            logger.exception("Unhandled error on %s %s", request.method, request.url.path)
            return JSONResponse(status_code=500, content={"detail": "Something went wrong.", "code": "SERVER_ERROR"})
