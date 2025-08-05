import axios from "axios";

const LOGGING_URL = "http://20.244.56.144/evaluation-service/logs";

type StackType = "backend" | "frontend";
type LevelType = "debug" | "info" | "warn" | "error" | "fatal";
type BackendPackageType =
  | "cache"
  | "controller"
  | "cron_job"
  | "db"
  | "domain"
  | "handler"
  | "repository"
  | "route"
  | "service";
type FrontendPackageType = "api";

type PackageType = BackendPackageType | FrontendPackageType;

export async function log(
  stack: StackType,
  level: LevelType,
  packageName: PackageType,
  message: string
): Promise<void> {
  try {
    await axios.post(
      LOGGING_URL,
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          // Add any auth token if required
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Failed to send log:", error);
    // Optionally log locally or fallback
  }
}
