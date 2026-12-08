import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateMonitoringSchema, type StateMonitoring } from "./state-monitoring.js";

export type Monitoring = {
  /** Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled. */
  state?: StateMonitoring;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoringSchema: Schema<Monitoring> = s.object<Monitoring>(
  {
    state: s.optional(s.lazy(() => stateMonitoringSchema)),
    _keysMap: {
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
