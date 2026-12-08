import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberTypeSchema, type MemberType } from "./member-type.js";
import {
  resourceTypeTransitGatewayMulticastGroupSchema,
  type ResourceTypeTransitGatewayMulticastGroup,
} from "./resource-type-transit-gateway-multicast-group.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type TransitGatewayMulticastGroup = {
  /** The IP address assigned to the transit gateway multicast group. */
  groupIpAddress?: string;
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the subnet. */
  subnetId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The type of resource, for example a VPC attachment. */
  resourceType?: ResourceTypeTransitGatewayMulticastGroup;
  /**
   * The ID of the Amazon Web Services account that owns the transit gateway multicast domain group
   * resource.
   */
  resourceOwnerId?: string;
  /** The ID of the transit gateway attachment. */
  networkInterfaceId?: string;
  /** Indicates that the resource is a transit gateway multicast group member. */
  groupMember?: boolean;
  /** Indicates that the resource is a transit gateway multicast group member. */
  groupSource?: boolean;
  /** The member type (for example, static). */
  memberType?: MemberType;
  /** The source type. */
  sourceType?: SourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastGroupSchema: Schema<TransitGatewayMulticastGroup> =
  s.object<TransitGatewayMulticastGroup>(
    {
      groupIpAddress: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeTransitGatewayMulticastGroupSchema)),
      resourceOwnerId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      groupMember: s.optional(s.boolean()),
      groupSource: s.optional(s.boolean()),
      memberType: s.optional(s.lazy(() => memberTypeSchema)),
      sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
      _keysMap: {
        groupIpAddress: "GroupIpAddress",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        subnetId: "SubnetId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceOwnerId: "ResourceOwnerId",
        networkInterfaceId: "NetworkInterfaceId",
        groupMember: "GroupMember",
        groupSource: "GroupSource",
        memberType: "MemberType",
        sourceType: "SourceType",
      },
    },
    { additionalProperties: s.json() },
  );
