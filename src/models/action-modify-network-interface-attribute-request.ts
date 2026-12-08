import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  connectionTrackingSpecificationRequestSchema,
  type ConnectionTrackingSpecificationRequest,
} from "./connection-tracking-specification-request.js";
import { enaSrdSpecificationSchema, type EnaSrdSpecification } from "./ena-srd-specification.js";
import {
  networkInterfaceAttachmentChangesSchema,
  type NetworkInterfaceAttachmentChanges,
} from "./network-interface-attachment-changes.js";

export type ActionModifyNetworkInterfaceAttributeRequest = {
  /** @default "ModifyNetworkInterfaceAttribute" */
  action?: "ModifyNetworkInterfaceAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  enaSrdSpecification?: EnaSrdSpecification;
  /**
   * If you’re modifying a network interface in a dual-stack or IPv6-only subnet, you have the
   * option to assign a primary IPv6 IP address. A primary IPv6 address is an IPv6 GUA address
   * associated with an ENI that you have enabled to use a primary IPv6 address. Use this option if
   * the instance that this ENI will be attached to relies on its IPv6 address not changing. Amazon
   * Web Services will automatically assign an IPv6 address associated with the ENI attached to your
   * instance to be the primary IPv6 address. Once you enable an IPv6 GUA address to be a primary
   * IPv6, you cannot disable it. When you ena
   */
  enablePrimaryIpv6?: boolean;
  connectionTrackingSpecification?: ConnectionTrackingSpecificationRequest;
  /**
   * Indicates whether to assign a public IPv4 address to a network interface. This option can be
   * enabled for any network interface but will only apply to the primary network interface (eth0).
   */
  associatePublicIpAddress?: boolean;
  /** A list of subnet IDs to associate with the network interface. */
  associatedSubnetIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network interface. */
  networkInterfaceId: string;
  description?: AttributeValue;
  sourceDestCheck?: AttributeBooleanValue;
  /**
   * Changes the security groups for the network interface. The new set of groups you specify
   * replaces the current set. You must specify at least one group, even if it's just the default
   * security group in the VPC. You must specify the ID of the security group, not the name.
   */
  groups?: string[];
  attachment?: NetworkInterfaceAttachmentChanges;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyNetworkInterfaceAttributeRequestSchema: Schema<ActionModifyNetworkInterfaceAttributeRequest> =
  s.object<ActionModifyNetworkInterfaceAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyNetworkInterfaceAttribute"), "ModifyNetworkInterfaceAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      enaSrdSpecification: s.optional(s.lazy(() => enaSrdSpecificationSchema)),
      enablePrimaryIpv6: s.optional(s.boolean()),
      connectionTrackingSpecification: s.optional(s.lazy(() => connectionTrackingSpecificationRequestSchema)),
      associatePublicIpAddress: s.optional(s.boolean()),
      associatedSubnetIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.string(),
      description: s.optional(s.lazy(() => attributeValueSchema)),
      sourceDestCheck: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      groups: s.optional(s.array(s.string())),
      attachment: s.optional(s.lazy(() => networkInterfaceAttachmentChangesSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        enaSrdSpecification: "EnaSrdSpecification",
        enablePrimaryIpv6: "EnablePrimaryIpv6",
        connectionTrackingSpecification: "ConnectionTrackingSpecification",
        associatePublicIpAddress: "AssociatePublicIpAddress",
        associatedSubnetIds: "AssociatedSubnetIds",
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        description: "Description",
        sourceDestCheck: "SourceDestCheck",
        groups: "Groups",
        attachment: "Attachment",
      },
    },
    { additionalProperties: s.json() },
  );
