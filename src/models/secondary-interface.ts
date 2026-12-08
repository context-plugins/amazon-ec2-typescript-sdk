import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secondaryInterfaceAttachmentSchema,
  type SecondaryInterfaceAttachment,
} from "./secondary-interface-attachment.js";
import {
  secondaryInterfaceIpv4AddressSchema,
  type SecondaryInterfaceIpv4Address,
} from "./secondary-interface-ipv4-address.js";
import { secondaryInterfaceTypeSchema, type SecondaryInterfaceType } from "./secondary-interface-type.js";
import { secondaryNetworkTypeSchema, type SecondaryNetworkType } from "./secondary-network-type.js";
import {
  statusSecondaryInterfaceSchema,
  type StatusSecondaryInterface,
} from "./status-secondary-interface.js";
import { tagSchema, type Tag } from "./tag.js";

export type SecondaryInterface = {
  /** The Availability Zone of the secondary interface. */
  availabilityZone?: string;
  /** The ID of the Availability Zone of the secondary interface. */
  availabilityZoneId?: string;
  attachment?: SecondaryInterfaceAttachment;
  /** The MAC address of the secondary interface. */
  macAddress?: string;
  /** The ID of the Amazon Web Services account that owns the secondary interface. */
  ownerId?: string;
  /** The private IPv4 addresses associated with the secondary interface. */
  privateIpv4Addresses?: SecondaryInterfaceIpv4Address[];
  /** The ID of the secondary interface. */
  secondaryInterfaceId?: string;
  /** The Amazon Resource Name (ARN) of the secondary interface. */
  secondaryInterfaceArn?: string;
  /** The type of secondary interface. */
  secondaryInterfaceType?: SecondaryInterfaceType;
  /** The ID of the secondary subnet. */
  secondarySubnetId?: string;
  /** The ID of the secondary network. */
  secondaryNetworkId?: string;
  /** The type of the secondary network. */
  secondaryNetworkType?: SecondaryNetworkType;
  /** Indicates whether source/destination checking is enabled. */
  sourceDestCheck?: boolean;
  /** The status of the secondary interface. */
  status?: StatusSecondaryInterface;
  /** The tags assigned to the secondary interface. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryInterfaceSchema: Schema<SecondaryInterface> = s.object<SecondaryInterface>(
  {
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    attachment: s.optional(s.lazy(() => secondaryInterfaceAttachmentSchema)),
    macAddress: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    privateIpv4Addresses: s.optional(s.array(s.lazy(() => secondaryInterfaceIpv4AddressSchema))),
    secondaryInterfaceId: s.optional(s.string()),
    secondaryInterfaceArn: s.optional(s.string()),
    secondaryInterfaceType: s.optional(s.lazy(() => secondaryInterfaceTypeSchema)),
    secondarySubnetId: s.optional(s.string()),
    secondaryNetworkId: s.optional(s.string()),
    secondaryNetworkType: s.optional(s.lazy(() => secondaryNetworkTypeSchema)),
    sourceDestCheck: s.optional(s.boolean()),
    status: s.optional(s.lazy(() => statusSecondaryInterfaceSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      attachment: "Attachment",
      macAddress: "MacAddress",
      ownerId: "OwnerId",
      privateIpv4Addresses: "PrivateIpv4Addresses",
      secondaryInterfaceId: "SecondaryInterfaceId",
      secondaryInterfaceArn: "SecondaryInterfaceArn",
      secondaryInterfaceType: "SecondaryInterfaceType",
      secondarySubnetId: "SecondarySubnetId",
      secondaryNetworkId: "SecondaryNetworkId",
      secondaryNetworkType: "SecondaryNetworkType",
      sourceDestCheck: "SourceDestCheck",
      status: "Status",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
