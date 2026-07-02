import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Use a placeholder projectId when not configured so the client doesn't throw
// at module load time. The `isSanityConfigured` guard in each page/component
// ensures no real requests are made before the env vars are set.
export const client = createClient({
  projectId: projectId || "placeholder",
  dataset: dataset || "production",
  apiVersion,
  useCdn: true,
});
