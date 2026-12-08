import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsEntrySchema, type DnsEntry } from "./dns-entry.js";
import { tagSchema, type Tag } from "./tag.js";

export type VpcEndpointAssociation = {
  /** The ID of the VPC endpoint association. */
  id?: string;
  /** The ID of the VPC endpoint. */
  vpcEndpointId?: string;
  /** The Amazon Resource Name (ARN) of the service network. */
  serviceNetworkArn?: string;
  /** The name of the service network. */
  serviceNetworkName?: string;
  /**
   * The connectivity status of the resources associated to a VPC endpoint. The resource is
   * accessible if the associated resource configuration is AVAILABLE, otherwise the resource is
   * inaccessible.
   */
  associatedResourceAccessibility?: string;
  /** A message related to why an VPC endpoint association failed. */
  failureReason?: string;
  /** An error code related to why an VPC endpoint association failed. */
  failureCode?: string;
  dnsEntry?: DnsEntry;
  privateDnsEntry?: DnsEntry;
  /** The Amazon Resource Name (ARN) of the associated resource. */
  associatedResourceArn?: string;
  /** The Amazon Resource Name (ARN) of the resource configuration group. */
  resourceConfigurationGroupArn?: string;
  /** The tags to apply to the VPC endpoint association. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointAssociationSchema: Schema<VpcEndpointAssociation> = s.object<VpcEndpointAssociation>(
  {
    id: s.optional(s.string()),
    vpcEndpointId: s.optional(s.string()),
    serviceNetworkArn: s.optional(s.string()),
    serviceNetworkName: s.optional(s.string()),
    associatedResourceAccessibility: s.optional(s.string()),
    failureReason: s.optional(s.string()),
    failureCode: s.optional(s.string()),
    dnsEntry: s.optional(s.lazy(() => dnsEntrySchema)),
    privateDnsEntry: s.optional(s.lazy(() => dnsEntrySchema)),
    associatedResourceArn: s.optional(s.string()),
    resourceConfigurationGroupArn: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      id: "Id",
      vpcEndpointId: "VpcEndpointId",
      serviceNetworkArn: "ServiceNetworkArn",
      serviceNetworkName: "ServiceNetworkName",
      associatedResourceAccessibility: "AssociatedResourceAccessibility",
      failureReason: "FailureReason",
      failureCode: "FailureCode",
      dnsEntry: "DnsEntry",
      privateDnsEntry: "PrivateDnsEntry",
      associatedResourceArn: "AssociatedResourceArn",
      resourceConfigurationGroupArn: "ResourceConfigurationGroupArn",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
