import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailabilityZoneAddress = {
  /**
   * For regional NAT gateways only: The Availability Zone where this specific NAT gateway
   * configuration will be active. Each AZ in a regional NAT gateway has its own configuration to
   * handle outbound NAT traffic from that AZ. A regional NAT gateway is a single NAT Gateway that
   * works across multiple availability zones (AZs) in your VPC, providing redundancy, scalability
   * and availability across all the AZs in a Region.
   */
  availabilityZone?: string;
  /**
   * For regional NAT gateways only: The ID of the Availability Zone where this specific NAT gateway
   * configuration will be active. Each AZ in a regional NAT gateway has its own configuration to
   * handle outbound NAT traffic from that AZ. Use this instead of AvailabilityZone for consistent
   * identification of AZs across Amazon Web Services Regions. A regional NAT gateway is a single
   * NAT Gateway that works across multiple availability zones (AZs) in your VPC, providing
   * redundancy, scalability and availability across all the AZs in a Region.
   */
  availabilityZoneId?: string;
  /**
   * The allocation IDs of the Elastic IP addresses (EIPs) to be used for handling outbound NAT
   * traffic in this specific Availability Zone.
   */
  allocationIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneAddressSchema: Schema<AvailabilityZoneAddress> =
  s.object<AvailabilityZoneAddress>(
    {
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      allocationIds: s.optional(s.array(s.string())),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        allocationIds: "AllocationIds",
      },
    },
    { additionalProperties: s.json() },
  );
