import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import {
  networkInterfaceAttachmentSchema,
  type NetworkInterfaceAttachment,
} from "./network-interface-attachment.js";

export type DescribeNetworkInterfaceAttributeResult = {
  attachment?: NetworkInterfaceAttachment;
  description?: AttributeValue;
  /** The security groups associated with the network interface. */
  groups?: GroupIdentifier[];
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  sourceDestCheck?: AttributeBooleanValue;
  /**
   * Indicates whether to assign a public IPv4 address to a network interface. This option can be
   * enabled for any network interface but will only apply to the primary network interface (eth0).
   */
  associatePublicIpAddress?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInterfaceAttributeResultSchema: Schema<DescribeNetworkInterfaceAttributeResult> =
  s.object<DescribeNetworkInterfaceAttributeResult>(
    {
      attachment: s.optional(s.lazy(() => networkInterfaceAttachmentSchema)),
      description: s.optional(s.lazy(() => attributeValueSchema)),
      groups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
      networkInterfaceId: s.optional(s.string()),
      sourceDestCheck: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      associatePublicIpAddress: s.optional(s.boolean()),
      _keysMap: {
        attachment: "Attachment",
        description: "Description",
        groups: "Groups",
        networkInterfaceId: "NetworkInterfaceId",
        sourceDestCheck: "SourceDestCheck",
        associatePublicIpAddress: "AssociatePublicIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
