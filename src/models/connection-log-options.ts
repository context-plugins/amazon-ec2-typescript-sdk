import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionLogOptions = {
  /** Indicates whether connection logging is enabled. */
  enabled?: boolean;
  /** The name of the CloudWatch Logs log group. Required if connection logging is enabled. */
  cloudwatchLogGroup?: string;
  /** The name of the CloudWatch Logs log stream to which the connection data is published. */
  cloudwatchLogStream?: string;
  /**
   * Specifies whether to include the authorization policy evaluation context in the connection logs
   * for the Client VPN endpoint.
   */
  includeAuthorizationPolicyContext?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionLogOptionsSchema: Schema<ConnectionLogOptions> = s.object<ConnectionLogOptions>(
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
