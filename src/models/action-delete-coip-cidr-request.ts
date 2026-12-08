import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteCoipCidrRequest = {
  /** @default "DeleteCoipCidr" */
  action?: "DeleteCoipCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A customer-owned IP address range that you want to delete. */
  cidr: string;
  /** The ID of the customer-owned address pool. */
  coipPoolId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteCoipCidrRequestSchema: Schema<ActionDeleteCoipCidrRequest> =
  s.object<ActionDeleteCoipCidrRequest>(
    {
      action: s.defaulted(s.literal("DeleteCoipCidr"), "DeleteCoipCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      cidr: s.string(),
      coipPoolId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        cidr: "Cidr",
        coipPoolId: "CoipPoolId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
