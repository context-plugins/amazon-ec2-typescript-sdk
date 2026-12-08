import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateNatGatewayAddressRequest = {
  /** @default "AssociateNatGatewayAddress" */
  action?: "AssociateNatGatewayAddress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the NAT gateway. */
  natGatewayId: string;
  /** The allocation IDs of EIPs that you want to associate with your NAT gateway. */
  allocationIds: string[];
  /** The private IPv4 addresses that you want to assign to the NAT gateway. */
  privateIpAddresses?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * For regional NAT gateways only: The Availability Zone where you want to associate an Elastic IP
   * address (EIP). The regional NAT gateway uses a separate EIP in each AZ to handle outbound NAT
   * traffic from that AZ. A regional NAT gateway is a single NAT Gateway that works across multiple
   * availability zones (AZs) in your VPC, providing redundancy, scalability and availability across
   * all the AZs in a Region.
   */
  availabilityZone?: string;
  /**
   * For regional NAT gateways only: The ID of the Availability Zone where you want to associate an
   * Elastic IP address (EIP). The regional NAT gateway uses a separate EIP in each AZ to handle
   * outbound NAT traffic from that AZ. Use this instead of AvailabilityZone for consistent
   * identification of AZs across Amazon Web Services Regions. A regional NAT gateway is a single
   * NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing
   * redundancy, scalability and availability across all the AZs in a Region.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateNatGatewayAddressRequestSchema: Schema<ActionAssociateNatGatewayAddressRequest> =
  s.object<ActionAssociateNatGatewayAddressRequest>(
    {
      action: s.defaulted(s.literal("AssociateNatGatewayAddress"), "AssociateNatGatewayAddress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      natGatewayId: s.string(),
      allocationIds: s.array(s.string()),
      privateIpAddresses: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        natGatewayId: "NatGatewayId",
        allocationIds: "AllocationIds",
        privateIpAddresses: "PrivateIpAddresses",
        dryRun: "DryRun",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
