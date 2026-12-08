import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceSecondaryInterfaceAttachmentSchema,
  type InstanceSecondaryInterfaceAttachment,
} from "./instance-secondary-interface-attachment.js";
import {
  instanceSecondaryInterfacePrivateIpAddressSchema,
  type InstanceSecondaryInterfacePrivateIpAddress,
} from "./instance-secondary-interface-private-ip-address.js";
import { interfaceTypeSchema, type InterfaceType } from "./interface-type.js";
import {
  statusInstanceSecondaryInterfaceSchema,
  type StatusInstanceSecondaryInterface,
} from "./status-instance-secondary-interface.js";

export type InstanceSecondaryInterface = {
  attachment?: InstanceSecondaryInterfaceAttachment;
  /** The MAC address of the secondary interface. */
  macAddress?: string;
  /** The ID of the secondary interface. */
  secondaryInterfaceId?: string;
  /** The Amazon Web Services account ID of the owner of the secondary interface. */
  ownerId?: string;
  /** The private IPv4 addresses associated with the secondary interface. */
  privateIpAddresses?: InstanceSecondaryInterfacePrivateIpAddress[];
  /** Indicates whether source/destination checking is enabled. */
  sourceDestCheck?: boolean;
  /** The status of the secondary interface. */
  status?: StatusInstanceSecondaryInterface;
  /** The ID of the secondary subnet. */
  secondarySubnetId?: string;
  /** The ID of the secondary network. */
  secondaryNetworkId?: string;
  /** The type of secondary interface. */
  interfaceType?: InterfaceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSecondaryInterfaceSchema: Schema<InstanceSecondaryInterface> =
  s.object<InstanceSecondaryInterface>(
    {
      attachment: s.optional(s.lazy(() => instanceSecondaryInterfaceAttachmentSchema)),
      macAddress: s.optional(s.string()),
      secondaryInterfaceId: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      privateIpAddresses: s.optional(s.array(s.lazy(() => instanceSecondaryInterfacePrivateIpAddressSchema))),
      sourceDestCheck: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusInstanceSecondaryInterfaceSchema)),
      secondarySubnetId: s.optional(s.string()),
      secondaryNetworkId: s.optional(s.string()),
      interfaceType: s.optional(s.lazy(() => interfaceTypeSchema)),
      _keysMap: {
        attachment: "Attachment",
        macAddress: "MacAddress",
        secondaryInterfaceId: "SecondaryInterfaceId",
        ownerId: "OwnerId",
        privateIpAddresses: "PrivateIpAddresses",
        sourceDestCheck: "SourceDestCheck",
        status: "Status",
        secondarySubnetId: "SecondarySubnetId",
        secondaryNetworkId: "SecondaryNetworkId",
        interfaceType: "InterfaceType",
      },
    },
    { additionalProperties: s.json() },
  );
