import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessLogCloudWatchLogsDestinationOptions = {
  /** Indicates whether logging is enabled. */
  enabled: boolean;
  /** The ID of the CloudWatch Logs log group. */
  logGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessLogCloudWatchLogsDestinationOptionsSchema: Schema<VerifiedAccessLogCloudWatchLogsDestinationOptions> =
  s.object<VerifiedAccessLogCloudWatchLogsDestinationOptions>(
    {
      enabled: s.boolean(),
      logGroup: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        logGroup: "LogGroup",
      },
    },
    { additionalProperties: s.json() },
  );
