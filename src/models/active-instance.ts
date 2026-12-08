import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceHealthSchema, type InstanceHealth } from "./instance-health.js";

export type ActiveInstance = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The instance type. */
  instanceType?: string;
  /** The ID of the Spot Instance request. */
  spotInstanceRequestId?: string;
  /**
   * The health status of the instance. If the status of either the instance status check or the
   * system status check is impaired, the health status of the instance is unhealthy. Otherwise, the
   * health status is healthy.
   */
  instanceHealth?: InstanceHealth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activeInstanceSchema: Schema<ActiveInstance> = s.object<ActiveInstance>(
  {
    instanceId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    spotInstanceRequestId: s.optional(s.string()),
    instanceHealth: s.optional(s.lazy(() => instanceHealthSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      instanceType: "InstanceType",
      spotInstanceRequestId: "SpotInstanceRequestId",
      instanceHealth: "InstanceHealth",
    },
  },
  { additionalProperties: s.json() },
);
