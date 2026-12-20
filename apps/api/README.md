# Application API

The FastAPI starter exposes only `GET /health`, which returns HTTP 200 with `{"status":"ok"}`. This is a liveness check, not a check of a database or AI service.

See the [starter notes](../../docs/features/web-api-starter.md) for Docker instructions. To run the API test later, use Python 3.12 in a virtual environment and run `python -m pip install -r requirements-dev.txt` followed by `python -m unittest discover -s tests` from this folder.
