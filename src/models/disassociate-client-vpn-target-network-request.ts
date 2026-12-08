import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateClientVpnTargetNetworkRequest = {
  /** The ID of the Client VPN endpoint from which to disassociate the target network. */
  clientVpnEndpointId: string;
  /** The ID of the target network association. */
  associationId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateClientVpnTargetNetworkRequestSchema: Schema<DisassociateClientVpnTargetNetworkRequest> =
  s.object<DisassociateClientVpnTargetNetworkRequest>(
    {
      clientVpnEndpointId: s.string(),
      associationId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        associationId: "AssociationId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
