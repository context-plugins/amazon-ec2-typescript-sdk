import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secondaryNetworkIpv4CidrBlockAssociationSchema,
  type SecondaryNetworkIpv4CidrBlockAssociation,
} from "./secondary-network-ipv4-cidr-block-association.js";
import {
  stateAmazonElasticComputeCloudSecondaryNetworkApiSchema,
  type StateAmazonElasticComputeCloudSecondaryNetworkApi,
} from "./state-amazon-elastic-compute-cloud-secondary-network-api.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAmazonElasticComputeCloudSecondaryNetworkApiSchema,
  type TypeAmazonElasticComputeCloudSecondaryNetworkApi,
} from "./type-amazon-elastic-compute-cloud-secondary-network-api.js";

export type SecondaryNetwork = {
  /** The ID of the secondary network. */
  secondaryNetworkId?: string;
  /** The Amazon Resource Name (ARN) of the secondary network. */
  secondaryNetworkArn?: string;
  /** The ID of the Amazon Web Services account that owns the secondary network. */
  ownerId?: string;
  /** The type of the secondary network. */
  type?: TypeAmazonElasticComputeCloudSecondaryNetworkApi;
  /** The state of the secondary network. */
  state?: StateAmazonElasticComputeCloudSecondaryNetworkApi;
  /** The reason for the current state of the secondary network. */
  stateReason?: string;
  /** Information about the IPv4 CIDR blocks associated with the secondary network. */
  ipv4CidrBlockAssociations?: SecondaryNetworkIpv4CidrBlockAssociation[];
  /** The tags assigned to the secondary network. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryNetworkSchema: Schema<SecondaryNetwork> = s.object<SecondaryNetwork>(
  {
    secondaryNetworkId: s.optional(s.string()),
    secondaryNetworkArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudSecondaryNetworkApiSchema)),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudSecondaryNetworkApiSchema)),
    stateReason: s.optional(s.string()),
    ipv4CidrBlockAssociations: s.optional(
      s.array(s.lazy(() => secondaryNetworkIpv4CidrBlockAssociationSchema)),
    ),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      secondaryNetworkId: "SecondaryNetworkId",
      secondaryNetworkArn: "SecondaryNetworkArn",
      ownerId: "OwnerId",
      type: "Type",
      state: "State",
      stateReason: "StateReason",
      ipv4CidrBlockAssociations: "Ipv4CidrBlockAssociations",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
