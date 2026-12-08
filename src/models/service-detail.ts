import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payerResponsibilitySchema, type PayerResponsibility } from "./payer-responsibility.js";
import { privateDnsDetailsSchema, type PrivateDnsDetails } from "./private-dns-details.js";
import {
  privateDnsNameVerificationStateSchema,
  type PrivateDnsNameVerificationState,
} from "./private-dns-name-verification-state.js";
import { serviceTypeDetailSchema, type ServiceTypeDetail } from "./service-type-detail.js";
import { supportedIpAddressTypeSchema, type SupportedIpAddressType } from "./supported-ip-address-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type ServiceDetail = {
  /** The name of the service. */
  serviceName?: string;
  /** The ID of the endpoint service. */
  serviceId?: string;
  /** The type of service. */
  serviceType?: ServiceTypeDetail[];
  /** The Region where the service is hosted. */
  serviceRegion?: string;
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
  /** The Amazon Web Services account ID of the service owner. */
  owner?: string;
  /** The DNS names for the service. */
  baseEndpointDnsNames?: string[];
  /** The private DNS name for the service. */
  privateDnsName?: string;
  /** The private DNS names assigned to the VPC endpoint service. */
  privateDnsNames?: PrivateDnsDetails[];
  /** Indicates whether the service supports endpoint policies. */
  vpcEndpointPolicySupported?: boolean;
  /**
   * Indicates whether VPC endpoint connection requests to the service must be accepted by the
   * service owner.
   */
  acceptanceRequired?: boolean;
  /**
   * Indicates whether the service manages its VPC endpoints. Management of the service VPC
   * endpoints using the VPC endpoint API is restricted.
   */
  managesVpcEndpoints?: boolean;
  /** The payer responsibility. */
  payerResponsibility?: PayerResponsibility;
  /** The tags assigned to the service. */
  tags?: Tag[];
  /**
   * The verification state of the VPC endpoint service. Consumers of the endpoint service cannot
   * use the private name when the state is not verified.
   */
  privateDnsNameVerificationState?: PrivateDnsNameVerificationState;
  /** The supported IP address types. */
  supportedIpAddressTypes?: SupportedIpAddressType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDetailSchema: Schema<ServiceDetail> = s.object<ServiceDetail>(
  {
    serviceName: s.optional(s.string()),
    serviceId: s.optional(s.string()),
    serviceType: s.optional(s.array(s.lazy(() => serviceTypeDetailSchema))),
    serviceRegion: s.optional(s.string()),
    availabilityZoneIds: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    owner: s.optional(s.string()),
    baseEndpointDnsNames: s.optional(s.array(s.string())),
    privateDnsName: s.optional(s.string()),
    privateDnsNames: s.optional(s.array(s.lazy(() => privateDnsDetailsSchema))),
    vpcEndpointPolicySupported: s.optional(s.boolean()),
    acceptanceRequired: s.optional(s.boolean()),
    managesVpcEndpoints: s.optional(s.boolean()),
    payerResponsibility: s.optional(s.lazy(() => payerResponsibilitySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    privateDnsNameVerificationState: s.optional(s.lazy(() => privateDnsNameVerificationStateSchema)),
    supportedIpAddressTypes: s.optional(s.array(s.lazy(() => supportedIpAddressTypeSchema))),
    _keysMap: {
      serviceName: "ServiceName",
      serviceId: "ServiceId",
      serviceType: "ServiceType",
      serviceRegion: "ServiceRegion",
      availabilityZoneIds: "AvailabilityZoneIds",
      availabilityZones: "AvailabilityZones",
      owner: "Owner",
      baseEndpointDnsNames: "BaseEndpointDnsNames",
      privateDnsName: "PrivateDnsName",
      privateDnsNames: "PrivateDnsNames",
      vpcEndpointPolicySupported: "VpcEndpointPolicySupported",
      acceptanceRequired: "AcceptanceRequired",
      managesVpcEndpoints: "ManagesVpcEndpoints",
      payerResponsibility: "PayerResponsibility",
      tags: "Tags",
      privateDnsNameVerificationState: "PrivateDnsNameVerificationState",
      supportedIpAddressTypes: "SupportedIpAddressTypes",
    },
  },
  { additionalProperties: s.json() },
);
