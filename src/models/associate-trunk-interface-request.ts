import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateTrunkInterfaceRequest = {
  /** The ID of the branch network interface. */
  branchInterfaceId: string;
  /** The ID of the trunk network interface. */
  trunkInterfaceId: string;
  /** The ID of the VLAN. This applies to the VLAN protocol. */
  vlanId?: number;
  /** The application key. This applies to the GRE protocol. */
  greKey?: number;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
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

export const associateTrunkInterfaceRequestSchema: Schema<AssociateTrunkInterfaceRequest> =
  s.object<AssociateTrunkInterfaceRequest>(
    {
      branchInterfaceId: s.string(),
      trunkInterfaceId: s.string(),
      vlanId: s.optional(s.int()),
      greKey: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        branchInterfaceId: "BranchInterfaceId",
        trunkInterfaceId: "TrunkInterfaceId",
        vlanId: "VlanId",
        greKey: "GreKey",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
