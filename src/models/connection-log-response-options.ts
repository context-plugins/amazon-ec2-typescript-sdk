import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionLogResponseOptions = {
  /** Indicates whether client connection logging is enabled for the Client VPN endpoint. */
  enabled?: boolean;
  /**
   * The name of the Amazon CloudWatch Logs log group to which connection logging data is published.
   */
  cloudwatchLogGroup?: string;
  /**
   * The name of the Amazon CloudWatch Logs log stream to which connection logging data is
   * published.
   */
  cloudwatchLogStream?: string;
  /**
   * Specifies whether the authorization policy evaluation context is included in the connection
   * logs for the Client VPN endpoint.
   */
  includeAuthorizationPolicyContext?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionLogResponseOptionsSchema: Schema<ConnectionLogResponseOptions> =
  s.object<ConnectionLogResponseOptions>(
    {
      enabled: s.optional(s.boolean()),
      cloudwatchLogGroup: s.optional(s.string()),
      cloudwatchLogStream: s.optional(s.string()),
      includeAuthorizationPolicyContext: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
        cloudwatchLogGroup: "CloudwatchLogGroup",
        cloudwatchLogStream: "CloudwatchLogStream",
        includeAuthorizationPolicyContext: "IncludeAuthorizationPolicyContext",
      },
    },
    { additionalProperties: s.json() },
  );
