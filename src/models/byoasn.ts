import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateByoasnSchema, type StateByoasn } from "./state-byoasn.js";

export type Byoasn = {
  /** A public 2-byte or 4-byte ASN. */
  asn?: string;
  /** An IPAM ID. */
  ipamId?: string;
  /** The status message. */
  statusMessage?: string;
  /** The provisioning state of the BYOASN. */
  state?: StateByoasn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byoasnSchema: Schema<Byoasn> = s.object<Byoasn>(
  {
    asn: s.optional(s.string()),
    ipamId: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateByoasnSchema)),
    _keysMap: {
      asn: "Asn",
      ipamId: "IpamId",
      statusMessage: "StatusMessage",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
