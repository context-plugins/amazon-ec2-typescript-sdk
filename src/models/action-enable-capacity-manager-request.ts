import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableCapacityManagerRequest = {
  /** @default "EnableCapacityManager" */
  action?: "EnableCapacityManager";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Specifies whether to enable cross-account access for Amazon Web Services Organizations. When
   * enabled, Capacity Manager can aggregate data from all accounts in your organization. Default is
   * false.
   */
  organizationsAccess?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableCapacityManagerRequestSchema: Schema<ActionEnableCapacityManagerRequest> =
  s.object<ActionEnableCapacityManagerRequest>(
    {
      action: s.defaulted(s.literal("EnableCapacityManager"), "EnableCapacityManager"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      organizationsAccess: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        organizationsAccess: "OrganizationsAccess",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
