import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpotFleetMonitoring = {
  /** Enables monitoring for the instance. Default: false */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFleetMonitoringSchema: Schema<SpotFleetMonitoring> = s.object<SpotFleetMonitoring>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
