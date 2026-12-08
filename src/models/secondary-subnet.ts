import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secondaryNetworkTypeSchema, type SecondaryNetworkType } from "./secondary-network-type.js";
import {
  secondarySubnetIpv4CidrBlockAssociationSchema,
  type SecondarySubnetIpv4CidrBlockAssociation,
} from "./secondary-subnet-ipv4-cidr-block-association.js";
import { stateSecondarySubnetSchema, type StateSecondarySubnet } from "./state-secondary-subnet.js";
import { tagSchema, type Tag } from "./tag.js";

export type SecondarySubnet = {
  /** The ID of the secondary subnet. */
  secondarySubnetId?: string;
  /** The Amazon Resource Name (ARN) of the secondary subnet. */
  secondarySubnetArn?: string;
  /** The ID of the secondary network. */
  secondaryNetworkId?: string;
  /** The type of the secondary network. */
  secondaryNetworkType?: SecondaryNetworkType;
  /** The ID of the Amazon Web Services account that owns the secondary subnet. */
  ownerId?: string;
  /** The ID of the Availability Zone of the secondary subnet. */
  availabilityZoneId?: string;
  /** The Availability Zone of the secondary subnet. */
  availabilityZone?: string;
  /** Information about the IPv4 CIDR blocks associated with the secondary subnet. */
  ipv4CidrBlockAssociations?: SecondarySubnetIpv4CidrBlockAssociation[];
  /** The state of the secondary subnet. */
  state?: StateSecondarySubnet;
  /** The reason for the current state of the secondary subnet. */
  stateReason?: string;
  /** The tags assigned to the secondary subnet. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondarySubnetSchema: Schema<SecondarySubnet> = s.object<SecondarySubnet>(
  {
    secondarySubnetId: s.optional(s.string()),
    secondarySubnetArn: s.optional(s.string()),
    secondaryNetworkId: s.optional(s.string()),
    secondaryNetworkType: s.optional(s.lazy(() => secondaryNetworkTypeSchema)),
    ownerId: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    ipv4CidrBlockAssociations: s.optional(
      s.array(s.lazy(() => secondarySubnetIpv4CidrBlockAssociationSchema)),
    ),
    state: s.optional(s.lazy(() => stateSecondarySubnetSchema)),
    stateReason: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      secondarySubnetId: "SecondarySubnetId",
      secondarySubnetArn: "SecondarySubnetArn",
      secondaryNetworkId: "SecondaryNetworkId",
      secondaryNetworkType: "SecondaryNetworkType",
      ownerId: "OwnerId",
      availabilityZoneId: "AvailabilityZoneId",
      availabilityZone: "AvailabilityZone",
      ipv4CidrBlockAssociations: "Ipv4CidrBlockAssociations",
      state: "State",
      stateReason: "StateReason",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
