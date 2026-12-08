import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateAddressRequest = {
  /** @default "DisassociateAddress" */
  action?: "DisassociateAddress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDisassociateAddressRequestSchema: Schema<ActionDisassociateAddressRequest> =
  s.object<ActionDisassociateAddressRequest>(
    {
      action: s.defaulted(s.literal("DisassociateAddress"), "DisassociateAddress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      associationId: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        associationId: "AssociationId",
        publicIp: "PublicIp",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
