import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsEntrySchema, type DnsEntry } from "./dns-entry.js";
import { dnsOptionsSchema, type DnsOptions } from "./dns-options.js";
import {
  ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema,
  type IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi,
} from "./ip-address-type-amazon-elastic-compute-cloud-vpc-endpoint-api.js";
import { lastErrorSchema, type LastError } from "./last-error.js";
import {
  payerResponsibilityEntrySchema,
  type PayerResponsibilityEntry,
} from "./payer-responsibility-entry.js";
import { securityGroupIdentifierSchema, type SecurityGroupIdentifier } from "./security-group-identifier.js";
import {
  stateAmazonElasticComputeCloudVpcEndpointApiSchema,
  type StateAmazonElasticComputeCloudVpcEndpointApi,
} from "./state-amazon-elastic-compute-cloud-vpc-endpoint-api.js";
import { subnetIpPrefixesSchema, type SubnetIpPrefixes } from "./subnet-ip-prefixes.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  vpcEndpointTypeVpcEndpointSchema,
  type VpcEndpointTypeVpcEndpoint,
} from "./vpc-endpoint-type-vpc-endpoint.js";

export type VpcEndpoint = {
  /** The ID of the endpoint. */
  vpcEndpointId?: string;
  /**
   * The type of endpoint. For more information about the types of VPC endpoints, see VPC endpoints
   * in the Amazon Web Services PrivateLink User Guide.
   */
  vpcEndpointType?: VpcEndpointTypeVpcEndpoint;
  /** The ID of the VPC to which the endpoint is associated. */
  vpcId?: string;
  /** The name of the service to which the endpoint is associated. */
  serviceName?: string;
  /** The state of the endpoint. */
  state?: StateAmazonElasticComputeCloudVpcEndpointApi;
  /** The policy document associated with the endpoint, if applicable. */
  policyDocument?: string;
  /** (Gateway endpoint) The IDs of the route tables associated with the endpoint. */
  routeTableIds?: string[];
  /**
   * (Interface, Gateway Load Balancer endpoints, Resource, ServiceNetwork, and Tunnel endpoints
   * only) The subnets for the endpoint.
   */
  subnetIds?: string[];
  /**
   * (Interface, Resource, ServiceNetwork, and Tunnel endpoints only) Information about the security
   * groups that are associated with the network interface.
   */
  groups?: SecurityGroupIdentifier[];
  /** The IP address type for the endpoint. */
  ipAddressType?: IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi;
  dnsOptions?: DnsOptions;
  /** (Interface endpoint) Indicates whether the VPC is associated with a private hosted zone. */
  privateDnsEnabled?: boolean;
  /** Indicates whether the endpoint is being managed by its service. */
  requesterManaged?: boolean;
  /**
   * (Interface, Gateway Load Balancer endpoints, Resource, ServiceNetwork, and Tunnel endpoints
   * only) The network interfaces for the endpoint.
   */
  networkInterfaceIds?: string[];
  /** (Interface endpoint) The DNS entries for the endpoint. */
  dnsEntries?: DnsEntry[];
  /** The date and time that the endpoint was created. */
  creationTimestamp?: Date;
  /** The tags assigned to the endpoint. */
  tags?: Tag[];
  /** The ID of the Amazon Web Services account that owns the endpoint. */
  ownerId?: string;
  lastError?: LastError;
  /** Array of IPv4 prefixes. */
  ipv4Prefixes?: SubnetIpPrefixes[];
  /** Array of IPv6 prefixes. */
  ipv6Prefixes?: SubnetIpPrefixes[];
  /** Reason for the failure. */
  failureReason?: string;
  /** The Amazon Resource Name (ARN) of the service network. */
  serviceNetworkArn?: string;
  /** The Amazon Resource Name (ARN) of the resource configuration. */
  resourceConfigurationArn?: string;
  /** The Region where the service is hosted. */
  serviceRegion?: string;
  /** The payer responsibility settings for the endpoint. */
  payerResponsibilities?: PayerResponsibilityEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointSchema: Schema<VpcEndpoint> = s.object<VpcEndpoint>(
  {
    vpcEndpointId: s.optional(s.string()),
    vpcEndpointType: s.optional(s.lazy(() => vpcEndpointTypeVpcEndpointSchema)),
    vpcId: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudVpcEndpointApiSchema)),
    policyDocument: s.optional(s.string()),
    routeTableIds: s.optional(s.array(s.string())),
    subnetIds: s.optional(s.array(s.string())),
    groups: s.optional(s.array(s.lazy(() => securityGroupIdentifierSchema))),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema)),
    dnsOptions: s.optional(s.lazy(() => dnsOptionsSchema)),
    privateDnsEnabled: s.optional(s.boolean()),
    requesterManaged: s.optional(s.boolean()),
    networkInterfaceIds: s.optional(s.array(s.string())),
    dnsEntries: s.optional(s.array(s.lazy(() => dnsEntrySchema))),
    creationTimestamp: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    ownerId: s.optional(s.string()),
    lastError: s.optional(s.lazy(() => lastErrorSchema)),
    ipv4Prefixes: s.optional(s.array(s.lazy(() => subnetIpPrefixesSchema))),
    ipv6Prefixes: s.optional(s.array(s.lazy(() => subnetIpPrefixesSchema))),
    failureReason: s.optional(s.string()),
    serviceNetworkArn: s.optional(s.string()),
    resourceConfigurationArn: s.optional(s.string()),
    serviceRegion: s.optional(s.string()),
    payerResponsibilities: s.optional(s.array(s.lazy(() => payerResponsibilityEntrySchema))),
    _keysMap: {
      vpcEndpointId: "VpcEndpointId",
      vpcEndpointType: "VpcEndpointType",
      vpcId: "VpcId",
      serviceName: "ServiceName",
      state: "State",
      policyDocument: "PolicyDocument",
      routeTableIds: "RouteTableIds",
      subnetIds: "SubnetIds",
      groups: "Groups",
      ipAddressType: "IpAddressType",
      dnsOptions: "DnsOptions",
      privateDnsEnabled: "PrivateDnsEnabled",
      requesterManaged: "RequesterManaged",
      networkInterfaceIds: "NetworkInterfaceIds",
      dnsEntries: "DnsEntries",
      creationTimestamp: "CreationTimestamp",
      tags: "Tags",
      ownerId: "OwnerId",
      lastError: "LastError",
      ipv4Prefixes: "Ipv4Prefixes",
      ipv6Prefixes: "Ipv6Prefixes",
      failureReason: "FailureReason",
      serviceNetworkArn: "ServiceNetworkArn",
      resourceConfigurationArn: "ResourceConfigurationArn",
      serviceRegion: "ServiceRegion",
      payerResponsibilities: "PayerResponsibilities",
    },
  },
  { additionalProperties: s.json() },
);
