import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVerifiedAccessGroupRequest = {
  /** @default "ModifyVerifiedAccessGroup" */
  action?: "ModifyVerifiedAccessGroup";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access group. */
  verifiedAccessGroupId: string;
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId?: string;
  /** A description for the Verified Access group. */
  description?: string;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVerifiedAccessGroupRequestSchema: Schema<ActionModifyVerifiedAccessGroupRequest> =
  s.object<ActionModifyVerifiedAccessGroupRequest>(
    {
      action: s.defaulted(s.literal("ModifyVerifiedAccessGroup"), "ModifyVerifiedAccessGroup"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessGroupId: s.string(),
      verifiedAccessInstanceId: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessGroupId: "VerifiedAccessGroupId",
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        description: "Description",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
