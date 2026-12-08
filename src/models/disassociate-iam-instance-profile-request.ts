import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateIamInstanceProfileRequest = {
  /** The ID of the IAM instance profile association. */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateIamInstanceProfileRequestSchema: Schema<DisassociateIamInstanceProfileRequest> =
  s.object<DisassociateIamInstanceProfileRequest>(
    {
      associationId: s.string(),
      _keysMap: {
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
