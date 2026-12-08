import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityModeSchema, type AvailabilityMode } from "./availability-mode.js";
import { availabilityZoneAddressSchema, type AvailabilityZoneAddress } from "./availability-zone-address.js";
import { connectivityTypeSchema, type ConnectivityType } from "./connectivity-type.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateNatGatewayRequest = {
  /** @default "CreateNatGateway" */
  action?: "CreateNatGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Specifies whether to create a zonal (single-AZ) or regional (multi-AZ) NAT gateway. Defaults to
   * zonal. A zonal NAT gateway is a NAT Gateway that provides redundancy and scalability within a
   * single availability zone. A regional NAT gateway is a single NAT Gateway that works across
   * multiple availability zones (AZs) in your VPC, providing redundancy, scalability and
   * availability across all the AZs in a Region. For more information, see Regional NAT gateways
   * for automatic multi-AZ expansion in the Amazon VPC User Guide.
   */
  availabilityMode?: AvailabilityMode;
  /**
   * [Public NAT gateways only] The allocation ID of an Elastic IP address to associate with the NAT
   * gateway. You cannot specify an Elastic IP address with a private NAT gateway. If the Elastic IP
   * address is associated with another resource, you must first disassociate it.
   */
  allocationId?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency. Constraint: Maximum 64 ASCII characters.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the subnet in which to create the NAT gateway. */
  subnetId?: string;
  /** The ID of the VPC where you want to create a regional NAT gateway. */
  vpcId?: string;
  /**
   * For regional NAT gateways only: Specifies which Availability Zones you want the NAT gateway to
   * support and the Elastic IP addresses (EIPs) to use in each AZ. The regional NAT gateway uses
   * these EIPs to handle outbound NAT traffic from their respective AZs. If not specified, the NAT
   * gateway will automatically expand to new AZs and associate EIPs upon detection of an elastic
   * network interface. If you specify this parameter, auto-expansion is disabled and you must
   * manually manage AZ coverage. A regional NAT gateway is a single NAT Gateway that works across
   * multiple availability zones (AZs) in you
   */
  availabilityZoneAddresses?: AvailabilityZoneAddress[];
  /** The tags to assign to the NAT gateway. */
  tagSpecifications?: TagSpecification[];
  /**
   * Indicates whether the NAT gateway supports public or private connectivity. The default is
   * public connectivity.
   */
  connectivityType?: ConnectivityType;
  /**
   * The private IPv4 address to assign to the NAT gateway. If you don't provide an address, a
   * private IPv4 address will be automatically assigned.
   */
  privateIpAddress?: string;
  /**
   * Secondary EIP allocation IDs. For more information, see Create a NAT gateway in the Amazon VPC
   * User Guide.
   */
  secondaryAllocationIds?: string[];
  /**
   * Secondary private IPv4 addresses. For more information about secondary addresses, see Create a
   * NAT gateway in the Amazon VPC User Guide.
   */
  secondaryPrivateIpAddresses?: string[];
  /**
   * [Private NAT gateway only] The number of secondary private IPv4 addresses you want to assign to
   * the NAT gateway. For more information about secondary addresses, see Create a NAT gateway in
   * the Amazon VPC User Guide.
   */
  secondaryPrivateIpAddressCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateNatGatewayRequestSchema: Schema<ActionCreateNatGatewayRequest> =
  s.object<ActionCreateNatGatewayRequest>(
    {
      action: s.defaulted(s.literal("CreateNatGateway"), "CreateNatGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityMode: s.optional(s.lazy(() => availabilityModeSchema)),
      allocationId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      subnetId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      availabilityZoneAddresses: s.optional(s.array(s.lazy(() => availabilityZoneAddressSchema))),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      connectivityType: s.optional(s.lazy(() => connectivityTypeSchema)),
      privateIpAddress: s.optional(s.string()),
      secondaryAllocationIds: s.optional(s.array(s.string())),
      secondaryPrivateIpAddresses: s.optional(s.array(s.string())),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityMode: "AvailabilityMode",
        allocationId: "AllocationId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        subnetId: "SubnetId",
        vpcId: "VpcId",
        availabilityZoneAddresses: "AvailabilityZoneAddresses",
        tagSpecifications: "TagSpecifications",
        connectivityType: "ConnectivityType",
        privateIpAddress: "PrivateIpAddress",
        secondaryAllocationIds: "SecondaryAllocationIds",
        secondaryPrivateIpAddresses: "SecondaryPrivateIpAddresses",
        secondaryPrivateIpAddressCount: "SecondaryPrivateIpAddressCount",
      },
    },
    { additionalProperties: s.json() },
  );
