import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The health status of the instance. If the status of either the instance status check or the
 * system status check is impaired, the health status of the instance is unhealthy. Otherwise, the
 * health status is healthy.
 */
export const InstanceHealth = {
  Healthy: "healthy",
  Unhealthy: "unhealthy",
} as const;
export type InstanceHealth = (typeof InstanceHealth)[keyof typeof InstanceHealth] | (string & {});

export const instanceHealthSchema: EnumSchema<InstanceHealth> = s.enumOf<InstanceHealth>(InstanceHealth);
