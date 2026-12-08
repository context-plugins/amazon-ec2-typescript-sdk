import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateSubnetCidrBlockRequest = {
  /** @default "DisassociateSubnetCidrBlock" */
  action?: "DisassociateSubnetCidrBlock";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The association ID for the CIDR block. */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisassociateSubnetCidrBlockRequestSchema: Schema<ActionDisassociateSubnetCidrBlockRequest> =
  s.object<ActionDisassociateSubnetCidrBlockRequest>(
    {
      action: s.defaulted(s.literal("DisassociateSubnetCidrBlock"), "DisassociateSubnetCidrBlock"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      associationId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
