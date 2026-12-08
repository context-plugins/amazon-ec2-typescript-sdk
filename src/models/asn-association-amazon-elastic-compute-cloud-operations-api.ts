import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateAsnAssociationSchema, type StateAsnAssociation } from "./state-asn-association.js";

export type AsnAssociationAmazonElasticComputeCloudOperationsApi = {
  /** The association's ASN. */
  asn?: string;
  /** The association's CIDR. */
  cidr?: string;
  /** The association's status message. */
  statusMessage?: string;
  /** The association's state. */
  state?: StateAsnAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asnAssociationAmazonElasticComputeCloudOperationsApiSchema: Schema<AsnAssociationAmazonElasticComputeCloudOperationsApi> =
  s.object<AsnAssociationAmazonElasticComputeCloudOperationsApi>(
    {
      asn: s.optional(s.string()),
      cidr: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAsnAssociationSchema)),
      _keysMap: {
        asn: "Asn",
        cidr: "Cidr",
        statusMessage: "StatusMessage",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
