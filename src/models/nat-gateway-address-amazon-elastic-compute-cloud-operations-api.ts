import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusNatGatewayAddressSchema, type StatusNatGatewayAddress } from "./status-nat-gateway-address.js";

export type NatGatewayAddressAmazonElasticComputeCloudOperationsApi = {
  /**
   * [Public NAT gateway only] The allocation ID of the Elastic IP address that's associated with
   * the NAT gateway.
   */
  allocationId?: string;
  /** The ID of the network interface associated with the NAT gateway. */
  networkInterfaceId?: string;
  /** The private IP address associated with the NAT gateway. */
  privateIp?: string;
  /** [Public NAT gateway only] The Elastic IP address associated with the NAT gateway. */
  publicIp?: string;
  /**
   * [Public NAT gateway only] The association ID of the Elastic IP address that's associated with
   * the NAT gateway.
   */
  associationId?: string;
  /** Defines if the IP address is the primary address. */
  isPrimary?: boolean;
  /** The address failure message. */
  failureMessage?: string;
  /** The address status. */
  status?: StatusNatGatewayAddress;
  /**
   * The Availability Zone where this Elastic IP address (EIP) is being used to handle outbound NAT
   * traffic.
   */
  availabilityZone?: string;
  /**
   * The ID of the Availability Zone where this Elastic IP address (EIP) is being used to handle
   * outbound NAT traffic. Use this instead of AvailabilityZone for consistent identification of AZs
   * across Amazon Web Services Regions.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewayAddressAmazonElasticComputeCloudOperationsApiSchema: Schema<NatGatewayAddressAmazonElasticComputeCloudOperationsApi> =
  s.object<NatGatewayAddressAmazonElasticComputeCloudOperationsApi>(
    {
      allocationId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      privateIp: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      associationId: s.optional(s.string()),
      isPrimary: s.optional(s.boolean()),
      failureMessage: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusNatGatewayAddressSchema)),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        allocationId: "AllocationId",
        networkInterfaceId: "NetworkInterfaceId",
        privateIp: "PrivateIp",
        publicIp: "PublicIp",
        associationId: "AssociationId",
        isPrimary: "IsPrimary",
        failureMessage: "FailureMessage",
        status: "Status",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
