/**
 * Server error monitoring (phase 10). Logs one structured line per failed
 * request: route, method, error name and digest. Never the request body,
 * query string or headers, so no learner data reaches the logs.
 * At launch, point the host's log drain at an alerting tool, or add Sentry
 * here once a DSN exists (launch checklist).
 */
import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const e = err as Error & { digest?: string };
  console.error(
    JSON.stringify({
      level: "error",
      at: new Date().toISOString(),
      route: context.routePath,
      type: context.routeType,
      method: request.method,
      path: request.path.split("?")[0],
      error: e.name,
      digest: e.digest ?? null,
    }),
  );
};
