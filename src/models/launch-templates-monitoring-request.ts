import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplatesMonitoringRequest = {
  /** Specify true to enable detailed monitoring. Otherwise, basic monitoring is enabled. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplatesMonitoringRequestSchema: Schema<LaunchTemplatesMonitoringRequest> =
  s.object<LaunchTemplatesMonitoringRequest>(
    {
      enabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
