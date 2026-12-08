import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateRouteTableRequest = {
  /** @default "DisassociateRouteTable" */
  action?: "DisassociateRouteTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDisassociateRouteTableRequestSchema: Schema<ActionDisassociateRouteTableRequest> =
  s.object<ActionDisassociateRouteTableRequest>(
    {
      action: s.defaulted(s.literal("DisassociateRouteTable"), "DisassociateRouteTable"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      associationId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
