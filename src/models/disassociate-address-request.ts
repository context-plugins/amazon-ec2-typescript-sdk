import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateAddressRequest = {
  /** The association ID. This parameter is required. */
  associationId?: string;
  /** Deprecated. */
  publicIp?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateAddressRequestSchema: Schema<DisassociateAddressRequest> =
  s.object<DisassociateAddressRequest>(
    {
      associationId: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        associationId: "AssociationId",
        publicIp: "PublicIp",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
