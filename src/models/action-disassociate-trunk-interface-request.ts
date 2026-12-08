import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateTrunkInterfaceRequest = {
  /** @default "DisassociateTrunkInterface" */
  action?: "DisassociateTrunkInterface";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDisassociateTrunkInterfaceRequestSchema: Schema<ActionDisassociateTrunkInterfaceRequest> =
  s.object<ActionDisassociateTrunkInterfaceRequest>(
    {
      action: s.defaulted(s.literal("DisassociateTrunkInterface"), "DisassociateTrunkInterface"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      associationId: s.string(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        associationId: "AssociationId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
