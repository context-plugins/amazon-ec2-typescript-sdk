import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateRouteTableRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The association ID representing the current association between the route table and subnet or
   * gateway.
   */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateRouteTableRequestSchema: Schema<DisassociateRouteTableRequest> =
  s.object<DisassociateRouteTableRequest>(
    {
      dryRun: s.optional(s.boolean()),
      associationId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
