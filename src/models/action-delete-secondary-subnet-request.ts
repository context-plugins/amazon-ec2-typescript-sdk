import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSecondarySubnetRequest = {
  /** @default "DeleteSecondarySubnet" */
  action?: "DeleteSecondarySubnet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the secondary subnet to delete. */
  secondarySubnetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteSecondarySubnetRequestSchema: Schema<ActionDeleteSecondarySubnetRequest> =
  s.object<ActionDeleteSecondarySubnetRequest>(
    {
      action: s.defaulted(s.literal("DeleteSecondarySubnet"), "DeleteSecondarySubnet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      secondarySubnetId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        secondarySubnetId: "SecondarySubnetId",
      },
    },
    { additionalProperties: s.json() },
  );
