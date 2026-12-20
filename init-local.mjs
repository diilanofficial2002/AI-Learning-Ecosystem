import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const result = spawnSync("docker", ["compose", "up", "--build", "--detach", "--wait"], {
  cwd: projectRoot,
  stdio: "inherit",
});

if (result.error || result.status !== 0) {
  console.error(result.error?.message ?? "Docker Compose could not start the local services.");
  console.error("Check that Docker Desktop is running. Inspect the output above or run docker compose logs.");
  process.exitCode = result.status ?? 1;
} else {
  console.log("Web: http://localhost:3000");
  console.log("API health: http://localhost:8000/health");
  console.log("Stop from the project root: docker compose down");
}
