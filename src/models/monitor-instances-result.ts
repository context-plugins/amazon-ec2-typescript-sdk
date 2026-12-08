import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceMonitoringSchema, type InstanceMonitoring } from "./instance-monitoring.js";

export type MonitorInstancesResult = {
  /** The monitoring information. */
  instanceMonitorings?: InstanceMonitoring[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorInstancesResultSchema: Schema<MonitorInstancesResult> = s.object<MonitorInstancesResult>(
  {
    instanceMonitorings: s.optional(s.array(s.lazy(() => instanceMonitoringSchema))),
    _keysMap: {
      instanceMonitorings: "InstanceMonitorings",
    },
  },
  { additionalProperties: s.json() },
);
