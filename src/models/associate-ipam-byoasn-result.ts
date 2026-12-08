import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asnAssociationSchema, type AsnAssociation } from "./asn-association.js";

export type AssociateIpamByoasnResult = {
  asnAssociation?: AsnAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateIpamByoasnResultSchema: Schema<AssociateIpamByoasnResult> =
  s.object<AssociateIpamByoasnResult>(
    {
      asnAssociation: s.optional(s.lazy(() => asnAssociationSchema)),
      _keysMap: {
        asnAssociation: "AsnAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
