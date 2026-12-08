import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessInstanceCustomSubDomain = {
  /** The subdomain. */
  subDomain?: string;
  /** The name servers. */
  nameservers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessInstanceCustomSubDomainSchema: Schema<VerifiedAccessInstanceCustomSubDomain> =
  s.object<VerifiedAccessInstanceCustomSubDomain>(
    {
      subDomain: s.optional(s.string()),
      nameservers: s.optional(s.array(s.string())),
      _keysMap: {
        subDomain: "SubDomain",
        nameservers: "Nameservers",
      },
    },
    { additionalProperties: s.json() },
  );
