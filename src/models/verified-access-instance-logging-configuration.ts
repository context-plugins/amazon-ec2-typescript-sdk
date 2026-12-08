import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessLogsSchema, type VerifiedAccessLogs } from "./verified-access-logs.js";

export type VerifiedAccessInstanceLoggingConfiguration = {
  /** The ID of the Amazon Web Services Verified Access instance. */
  verifiedAccessInstanceId?: string;
  accessLogs?: VerifiedAccessLogs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessInstanceLoggingConfigurationSchema: Schema<VerifiedAccessInstanceLoggingConfiguration> =
  s.object<VerifiedAccessInstanceLoggingConfiguration>(
    {
      verifiedAccessInstanceId: s.optional(s.string()),
      accessLogs: s.optional(s.lazy(() => verifiedAccessLogsSchema)),
      _keysMap: {
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        accessLogs: "AccessLogs",
      },
    },
    { additionalProperties: s.json() },
  );
