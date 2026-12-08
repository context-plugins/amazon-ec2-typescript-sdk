import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateVpcCidrBlockRequest = {
  /** The association ID for the CIDR block. */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateVpcCidrBlockRequestSchema: Schema<DisassociateVpcCidrBlockRequest> =
  s.object<DisassociateVpcCidrBlockRequest>(
    {
      associationId: s.string(),
      _keysMap: {
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
