import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAddressResult = {
  /** The ID that represents the association of the Elastic IP address with an instance. */
  associationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAddressResultSchema: Schema<AssociateAddressResult> = s.object<AssociateAddressResult>(
  {
    associationId: s.optional(s.string()),
    _keysMap: {
      associationId: "AssociationId",
    },
  },
  { additionalProperties: s.json() },
);
