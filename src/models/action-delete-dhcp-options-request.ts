import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDhcpOptionsRequest = {
  /** @default "DeleteDhcpOptions" */
  action?: "DeleteDhcpOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the DHCP options set. */
  dhcpOptionsId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDhcpOptionsRequestSchema: Schema<ActionDeleteDhcpOptionsRequest> =
  s.object<ActionDeleteDhcpOptionsRequest>(
    {
      action: s.defaulted(s.literal("DeleteDhcpOptions"), "DeleteDhcpOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dhcpOptionsId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dhcpOptionsId: "DhcpOptionsId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
