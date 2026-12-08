import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetAddressAttributeRequest = {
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

export const resetAddressAttributeRequestSchema: Schema<ResetAddressAttributeRequest> =
  s.object<ResetAddressAttributeRequest>(
    {
      allocationId: s.string(),
      attribute: s.defaulted(s.literal("domain-name"), "domain-name"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        allocationId: "AllocationId",
        attribute: "Attribute",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
