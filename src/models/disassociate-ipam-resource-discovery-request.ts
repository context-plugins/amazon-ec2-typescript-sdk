import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateIpamResourceDiscoveryRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A resource discovery association ID. */
  ipamResourceDiscoveryAssociationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateIpamResourceDiscoveryRequestSchema: Schema<DisassociateIpamResourceDiscoveryRequest> =
  s.object<DisassociateIpamResourceDiscoveryRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamResourceDiscoveryAssociationId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        ipamResourceDiscoveryAssociationId: "IpamResourceDiscoveryAssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
