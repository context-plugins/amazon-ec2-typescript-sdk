import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateTrunkInterfaceRequest = {
  /** The ID of the association */
  associationId: string;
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

export const disassociateTrunkInterfaceRequestSchema: Schema<DisassociateTrunkInterfaceRequest> =
  s.object<DisassociateTrunkInterfaceRequest>(
    {
      associationId: s.string(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        associationId: "AssociationId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
