import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsEntrySchema, type DnsEntry } from "./dns-entry.js";
import {
  ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema,
  type IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi,
} from "./ip-address-type-amazon-elastic-compute-cloud-vpc-endpoint-api.js";
import {
  payerResponsibilityEntrySchema,
  type PayerResponsibilityEntry,
} from "./payer-responsibility-entry.js";
import { tagSchema, type Tag } from "./tag.js";
import { vpcEndpointStateSchema, type VpcEndpointState } from "./vpc-endpoint-state.js";

export type VpcEndpointConnection = {
  /** The ID of the service to which the endpoint is connected. */
  serviceId?: string;
  /** The ID of the VPC endpoint. */
  vpcEndpointId?: string;
  /** The ID of the Amazon Web Services account that owns the VPC endpoint. */
  vpcEndpointOwner?: string;
  /** The state of the VPC endpoint. */
  vpcEndpointState?: VpcEndpointState;
  /** The date and time that the VPC endpoint was created. */
  creationTimestamp?: Date;
  /** The DNS entries for the VPC endpoint. */
  dnsEntries?: DnsEntry[];
  /** The Amazon Resource Names (ARNs) of the network load balancers for the service. */
  networkLoadBalancerArns?: string[];
  /** The Amazon Resource Names (ARNs) of the Gateway Load Balancers for the service. */
  gatewayLoadBalancerArns?: string[];
  /** The IP address type for the endpoint. */
  ipAddressType?: IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi;
  /** The ID of the VPC endpoint connection. */
  vpcEndpointConnectionId?: string;
  /** The tags. */
  tags?: Tag[];
  /** The Region of the endpoint. */
  vpcEndpointRegion?: string;
  /** The payer responsibility settings for the endpoint. */
  payerResponsibilities?: PayerResponsibilityEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointConnectionSchema: Schema<VpcEndpointConnection> = s.object<VpcEndpointConnection>(
  {
    serviceId: s.optional(s.string()),
    vpcEndpointId: s.optional(s.string()),
    vpcEndpointOwner: s.optional(s.string()),
    vpcEndpointState: s.optional(s.lazy(() => vpcEndpointStateSchema)),
    creationTimestamp: s.optional(s.dateTime()),
    dnsEntries: s.optional(s.array(s.lazy(() => dnsEntrySchema))),
    networkLoadBalancerArns: s.optional(s.array(s.string())),
    gatewayLoadBalancerArns: s.optional(s.array(s.string())),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema)),
    vpcEndpointConnectionId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcEndpointRegion: s.optional(s.string()),
    payerResponsibilities: s.optional(s.array(s.lazy(() => payerResponsibilityEntrySchema))),
    _keysMap: {
      serviceId: "ServiceId",
      vpcEndpointId: "VpcEndpointId",
      vpcEndpointOwner: "VpcEndpointOwner",
      vpcEndpointState: "VpcEndpointState",
      creationTimestamp: "CreationTimestamp",
      dnsEntries: "DnsEntries",
      networkLoadBalancerArns: "NetworkLoadBalancerArns",
      gatewayLoadBalancerArns: "GatewayLoadBalancerArns",
      ipAddressType: "IpAddressType",
      vpcEndpointConnectionId: "VpcEndpointConnectionId",
      tags: "Tags",
      vpcEndpointRegion: "VpcEndpointRegion",
      payerResponsibilities: "PayerResponsibilities",
    },
  },
  { additionalProperties: s.json() },
);
