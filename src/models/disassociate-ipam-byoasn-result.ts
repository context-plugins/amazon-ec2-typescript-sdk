import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asnAssociationSchema, type AsnAssociation } from "./asn-association.js";

export type DisassociateIpamByoasnResult = {
  asnAssociation?: AsnAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateIpamByoasnResultSchema: Schema<DisassociateIpamByoasnResult> =
  s.object<DisassociateIpamByoasnResult>(
    {
      asnAssociation: s.optional(s.lazy(() => asnAssociationSchema)),
      _keysMap: {
        asnAssociation: "AsnAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
