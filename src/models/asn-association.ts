import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudIpamByoasnApiSchema,
  type StateAmazonElasticComputeCloudIpamByoasnApi,
} from "./state-amazon-elastic-compute-cloud-ipam-byoasn-api.js";

export type AsnAssociation = {
  /** The association's ASN. */
  asn?: string;
  /** The association's CIDR. */
  cidr?: string;
  /** The association's status message. */
  statusMessage?: string;
  /** The association's state. */
  state?: StateAmazonElasticComputeCloudIpamByoasnApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asnAssociationSchema: Schema<AsnAssociation> = s.object<AsnAssociation>(
  {
    asn: s.optional(s.string()),
    cidr: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamByoasnApiSchema)),
    _keysMap: {
      asn: "Asn",
      cidr: "Cidr",
      statusMessage: "StatusMessage",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
