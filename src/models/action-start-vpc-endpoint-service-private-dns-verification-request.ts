import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionStartVpcEndpointServicePrivateDnsVerificationRequest = {
  /** @default "StartVpcEndpointServicePrivateDnsVerification" */
  action?: "StartVpcEndpointServicePrivateDnsVerification";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the endpoint service. */
  serviceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStartVpcEndpointServicePrivateDnsVerificationRequestSchema: Schema<ActionStartVpcEndpointServicePrivateDnsVerificationRequest> =
  s.object<ActionStartVpcEndpointServicePrivateDnsVerificationRequest>(
    {
      action: s.defaulted(
        s.literal("StartVpcEndpointServicePrivateDnsVerification"),
        "StartVpcEndpointServicePrivateDnsVerification",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceId: "ServiceId",
      },
    },
    { additionalProperties: s.json() },
  );
