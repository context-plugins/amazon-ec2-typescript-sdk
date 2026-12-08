import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionResetAddressAttributeRequest = {
  /** @default "ResetAddressAttribute" */
  action?: "ResetAddressAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** [EC2-VPC] The allocation ID. */
  allocationId: string;
  /** The attribute of the IP address. @default "domain-name" */
  attribute?: "domain-name";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetAddressAttributeRequestSchema: Schema<ActionResetAddressAttributeRequest> =
  s.object<ActionResetAddressAttributeRequest>(
    {
      action: s.defaulted(s.literal("ResetAddressAttribute"), "ResetAddressAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      allocationId: s.string(),
      attribute: s.defaulted(s.literal("domain-name"), "domain-name"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        allocationId: "AllocationId",
        attribute: "Attribute",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
