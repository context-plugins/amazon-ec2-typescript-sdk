import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableAddressTransferRequest = {
  /** @default "EnableAddressTransfer" */
  action?: "EnableAddressTransfer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The allocation ID of an Elastic IP address. */
  allocationId: string;
  /** The ID of the account that you want to transfer the Elastic IP address to. */
  transferAccountId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableAddressTransferRequestSchema: Schema<ActionEnableAddressTransferRequest> =
  s.object<ActionEnableAddressTransferRequest>(
    {
      action: s.defaulted(s.literal("EnableAddressTransfer"), "EnableAddressTransfer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      allocationId: s.string(),
      transferAccountId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        allocationId: "AllocationId",
        transferAccountId: "TransferAccountId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
