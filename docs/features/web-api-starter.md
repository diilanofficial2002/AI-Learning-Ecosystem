# Web and API starter

[Feature index](./features-index.md) | [Architecture](../architecture/architecture.md)

The starter contains an independent Next.js page and an API liveness check. It does not connect the browser to the API yet; there is no database, AI service, authentication, or deployment configuration in this feature.

| Entry point | Purpose |
| --- | --- |
| [Web homepage](../../apps/web/src/app/page.tsx) | Renders a project heading and starter message at `/`. |
| [API route](../../apps/api/app/main.py) | Returns HTTP 200 and `{"status":"ok"}` at `GET /health`. |
| [Local Compose file](../../compose.yaml) | Builds both images, binds their ports to localhost, and probes the API. |
| [Web unit test](../../apps/web/tests/home.test.tsx) | Checks that the homepage renders the project heading. |
| [API route test](../../apps/api/tests/test_health.py) | Checks the health response code and body. |

When ready to run, open Docker Desktop and run `node init-local.mjs` from the project root with Node.js 22 or later. The [local startup script](../../init-local.mjs) builds and starts the two Compose services in the background. Open `http://localhost:3000` and `http://localhost:8000/health`. Stop and remove the local containers with `docker compose down`. The API health response only checks that the process can serve HTTP.
