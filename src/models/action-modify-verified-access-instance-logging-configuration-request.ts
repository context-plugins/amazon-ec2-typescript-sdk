import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessLogOptionsSchema,
  type VerifiedAccessLogOptions,
} from "./verified-access-log-options.js";

export type ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest = {
  /** @default "ModifyVerifiedAccessInstanceLoggingConfiguration" */
  action?: "ModifyVerifiedAccessInstanceLoggingConfiguration";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId: string;
  accessLogs: VerifiedAccessLogOptions;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVerifiedAccessInstanceLoggingConfigurationRequestSchema: Schema<ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest> =
  s.object<ActionModifyVerifiedAccessInstanceLoggingConfigurationRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVerifiedAccessInstanceLoggingConfiguration"),
        "ModifyVerifiedAccessInstanceLoggingConfiguration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessInstanceId: s.string(),
      accessLogs: verifiedAccessLogOptionsSchema,
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        accessLogs: "AccessLogs",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
