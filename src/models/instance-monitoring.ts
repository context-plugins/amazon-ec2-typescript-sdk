import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitoringSchema, type Monitoring } from "./monitoring.js";

export type InstanceMonitoring = {
  /** The ID of the instance. */
  instanceId?: string;
  monitoring?: Monitoring;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMonitoringSchema: Schema<InstanceMonitoring> = s.object<InstanceMonitoring>(
  {
    instanceId: s.optional(s.string()),
    monitoring: s.optional(s.lazy(() => monitoringSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      monitoring: "Monitoring",
    },
  },
  { additionalProperties: s.json() },
);
