import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateSecondaryNetworkIpv4CidrBlockAssociationSchema,
  type StateSecondaryNetworkIpv4CidrBlockAssociation,
} from "./state-secondary-network-ipv4-cidr-block-association.js";

export type SecondaryNetworkIpv4CidrBlockAssociation = {
  /** The association ID for the IPv4 CIDR block. */
  associationId?: string;
  /** The IPv4 CIDR block. */
  cidrBlock?: string;
  /** The state of the CIDR block association. */
  state?: StateSecondaryNetworkIpv4CidrBlockAssociation;
  /** The reason for the current state of the CIDR block association. */
  stateReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryNetworkIpv4CidrBlockAssociationSchema: Schema<SecondaryNetworkIpv4CidrBlockAssociation> =
  s.object<SecondaryNetworkIpv4CidrBlockAssociation>(
    {
      associationId: s.optional(s.string()),
      cidrBlock: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateSecondaryNetworkIpv4CidrBlockAssociationSchema)),
      stateReason: s.optional(s.string()),
      _keysMap: {
        associationId: "AssociationId",
        cidrBlock: "CidrBlock",
        state: "State",
        stateReason: "StateReason",
      },
    },
    { additionalProperties: s.json() },
  );
