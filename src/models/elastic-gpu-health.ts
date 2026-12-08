import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusElasticGpuHealthSchema, type StatusElasticGpuHealth } from "./status-elastic-gpu-health.js";

export type ElasticGpuHealth = {
  /** The health status. */
  status?: StatusElasticGpuHealth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticGpuHealthSchema: Schema<ElasticGpuHealth> = s.object<ElasticGpuHealth>(
  {
    status: s.optional(s.lazy(() => statusElasticGpuHealthSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
