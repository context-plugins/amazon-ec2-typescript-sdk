import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVerifiedAccessInstanceRequest = {
  /** @default "ModifyVerifiedAccessInstance" */
  action?: "ModifyVerifiedAccessInstance";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId: string;
  /** A description for the Verified Access instance. */
  description?: string;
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
  /** The custom subdomain. */
  cidrEndpointsCustomSubDomain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVerifiedAccessInstanceRequestSchema: Schema<ActionModifyVerifiedAccessInstanceRequest> =
  s.object<ActionModifyVerifiedAccessInstanceRequest>(
    {
      action: s.defaulted(s.literal("ModifyVerifiedAccessInstance"), "ModifyVerifiedAccessInstance"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessInstanceId: s.string(),
      description: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      cidrEndpointsCustomSubDomain: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        description: "Description",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        cidrEndpointsCustomSubDomain: "CidrEndpointsCustomSubDomain",
      },
    },
    { additionalProperties: s.json() },
  );
