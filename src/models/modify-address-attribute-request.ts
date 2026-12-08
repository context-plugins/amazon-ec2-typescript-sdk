import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyAddressAttributeRequest = {
  /** [EC2-VPC] The allocation ID. */
  allocationId: string;
  /** The domain name to modify for the IP address. */
  domainName?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyAddressAttributeRequestSchema: Schema<ModifyAddressAttributeRequest> =
  s.object<ModifyAddressAttributeRequest>(
    {
      allocationId: s.string(),
      domainName: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        allocationId: "AllocationId",
        domainName: "DomainName",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
