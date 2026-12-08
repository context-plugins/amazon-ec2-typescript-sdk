import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplatesMonitoring = {
  /** Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplatesMonitoringSchema: Schema<LaunchTemplatesMonitoring> =
  s.object<LaunchTemplatesMonitoring>(
    {
      enabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
