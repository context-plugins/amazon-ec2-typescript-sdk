import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payerResponsibilitySchema, type PayerResponsibility } from "./payer-responsibility.js";
import {
  privateDnsNameConfigurationSchema,
  type PrivateDnsNameConfiguration,
} from "./private-dns-name-configuration.js";
import { serviceStateSchema, type ServiceState } from "./service-state.js";
import { serviceTypeDetailSchema, type ServiceTypeDetail } from "./service-type-detail.js";
import { supportedIpAddressTypeSchema, type SupportedIpAddressType } from "./supported-ip-address-type.js";
import { supportedRegionDetailSchema, type SupportedRegionDetail } from "./supported-region-detail.js";
import { tagSchema, type Tag } from "./tag.js";

export type ServiceConfiguration = {
  /** The type of service. */
  serviceType?: ServiceTypeDetail[];
  /** The ID of the service. */
  serviceId?: string;
  /** The name of the service. */
  serviceName?: string;
  /** The service state. */
  serviceState?: ServiceState;
  /**
   * The IDs of the Availability Zones in which the service is available. Either AvailabilityZone or
   * AvailabilityZoneId can be specified, but not both
   */
  availabilityZoneIds?: string[];
  /**
   * The Availability Zones in which the service is available. Either AvailabilityZone or
   * AvailabilityZoneId can be specified, but not both
   */
  availabilityZones?: string[];
  /**
   * Indicates whether requests from other Amazon Web Services accounts to create an endpoint to the
   * service must first be accepted.
   */
  acceptanceRequired?: boolean;
  /**
   * Indicates whether the service manages its VPC endpoints. Management of the service VPC
   * endpoints using the VPC endpoint API is restricted.
   */
  managesVpcEndpoints?: boolean;
  /** The Amazon Resource Names (ARNs) of the Network Load Balancers for the service. */
  networkLoadBalancerArns?: string[];
  /** The Amazon Resource Names (ARNs) of the Gateway Load Balancers for the service. */
  gatewayLoadBalancerArns?: string[];
  /** The supported IP address types. */
  supportedIpAddressTypes?: SupportedIpAddressType[];
  /** The DNS names for the service. */
  baseEndpointDnsNames?: string[];
  /** The private DNS name for the service. */
  privateDnsName?: string;
  privateDnsNameConfiguration?: PrivateDnsNameConfiguration;
  /** The payer responsibility. */
  payerResponsibility?: PayerResponsibility;
  /** The tags assigned to the service. */
  tags?: Tag[];
  /** The supported Regions. */
  supportedRegions?: SupportedRegionDetail[];
  /**
   * Indicates whether consumers can access the service from a Region other than the Region where
   * the service is hosted.
   */
  remoteAccessEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConfigurationSchema: Schema<ServiceConfiguration> = s.object<ServiceConfiguration>(
  {
    serviceType: s.optional(s.array(s.lazy(() => serviceTypeDetailSchema))),
    serviceId: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    serviceState: s.optional(s.lazy(() => serviceStateSchema)),
    availabilityZoneIds: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    acceptanceRequired: s.optional(s.boolean()),
    managesVpcEndpoints: s.optional(s.boolean()),
    networkLoadBalancerArns: s.optional(s.array(s.string())),
    gatewayLoadBalancerArns: s.optional(s.array(s.string())),
    supportedIpAddressTypes: s.optional(s.array(s.lazy(() => supportedIpAddressTypeSchema))),
    baseEndpointDnsNames: s.optional(s.array(s.string())),
    privateDnsName: s.optional(s.string()),
    privateDnsNameConfiguration: s.optional(s.lazy(() => privateDnsNameConfigurationSchema)),
    payerResponsibility: s.optional(s.lazy(() => payerResponsibilitySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    supportedRegions: s.optional(s.array(s.lazy(() => supportedRegionDetailSchema))),
    remoteAccessEnabled: s.optional(s.boolean()),
    _keysMap: {
      serviceType: "ServiceType",
      serviceId: "ServiceId",
      serviceName: "ServiceName",
      serviceState: "ServiceState",
      availabilityZoneIds: "AvailabilityZoneIds",
      availabilityZones: "AvailabilityZones",
      acceptanceRequired: "AcceptanceRequired",
      managesVpcEndpoints: "ManagesVpcEndpoints",
      networkLoadBalancerArns: "NetworkLoadBalancerArns",
      gatewayLoadBalancerArns: "GatewayLoadBalancerArns",
      supportedIpAddressTypes: "SupportedIpAddressTypes",
      baseEndpointDnsNames: "BaseEndpointDnsNames",
      privateDnsName: "PrivateDnsName",
      privateDnsNameConfiguration: "PrivateDnsNameConfiguration",
      payerResponsibility: "PayerResponsibility",
      tags: "Tags",
      supportedRegions: "SupportedRegions",
      remoteAccessEnabled: "RemoteAccessEnabled",
    },
  },
  { additionalProperties: s.json() },
);
