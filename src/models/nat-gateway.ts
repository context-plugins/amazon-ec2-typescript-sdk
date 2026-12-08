import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoProvisionZonesSchema, type AutoProvisionZones } from "./auto-provision-zones.js";
import { autoScalingIpsSchema, type AutoScalingIps } from "./auto-scaling-ips.js";
import {
  availabilityModeNatGatewaySchema,
  type AvailabilityModeNatGateway,
} from "./availability-mode-nat-gateway.js";
import {
  connectivityTypeNatGatewaySchema,
  type ConnectivityTypeNatGateway,
} from "./connectivity-type-nat-gateway.js";
import { natGatewayAddressSchema, type NatGatewayAddress } from "./nat-gateway-address.js";
import {
  natGatewayAttachedApplianceSchema,
  type NatGatewayAttachedAppliance,
} from "./nat-gateway-attached-appliance.js";
import { provisionedBandwidthSchema, type ProvisionedBandwidth } from "./provisioned-bandwidth.js";
import {
  stateAmazonElasticComputeCloudNatGatewayApiSchema,
  type StateAmazonElasticComputeCloudNatGatewayApi,
} from "./state-amazon-elastic-compute-cloud-nat-gateway-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type NatGateway = {
  /** The date and time the NAT gateway was created. */
  createTime?: Date;
  /** The date and time the NAT gateway was deleted, if applicable. */
  deleteTime?: Date;
  /**
   * If the NAT gateway could not be created, specifies the error code for the failure.
   * (InsufficientFreeAddressesInSubnet | Gateway.NotAttached | InvalidAllocationID.NotFound |
   * Resource.AlreadyAssociated | InternalError | InvalidSubnetID.NotFound)
   */
  failureCode?: string;
  /**
   * If the NAT gateway could not be created, specifies the error message for the failure, that
   * corresponds to the error code. For InsufficientFreeAddressesInSubnet: "Subnet has insufficient
   * free addresses to create this NAT gateway" For Gateway.NotAttached: "Network vpc-xxxxxxxx has
   * no Internet gateway attached" For InvalidAllocationID.NotFound: "Elastic IP address
   * eipalloc-xxxxxxxx could not be associated with this NAT gateway" For
   * Resource.AlreadyAssociated: "Elastic IP address eipalloc-xxxxxxxx is already associated" For
   * InternalError: "Network interface eni-xxxxxxxx, created and used internall
   */
  failureMessage?: string;
  /** Information about the IP addresses and network interface associated with the NAT gateway. */
  natGatewayAddresses?: NatGatewayAddress[];
  /** The ID of the NAT gateway. */
  natGatewayId?: string;
  provisionedBandwidth?: ProvisionedBandwidth;
  /**
   * The state of the NAT gateway. pending: The NAT gateway is being created and is not ready to
   * process traffic. failed: The NAT gateway could not be created. Check the failureCode and
   * failureMessage fields for the reason. available: The NAT gateway is able to process traffic.
   * This status remains until you delete the NAT gateway, and does not indicate the health of the
   * NAT gateway. deleting: The NAT gateway is in the process of being terminated and may still be
   * processing traffic. deleted: The NAT gateway has been terminated and is no longer processing
   * traffic.
   */
  state?: StateAmazonElasticComputeCloudNatGatewayApi;
  /** The ID of the subnet in which the NAT gateway is located. */
  subnetId?: string;
  /** The ID of the VPC in which the NAT gateway is located. */
  vpcId?: string;
  /** The tags for the NAT gateway. */
  tags?: Tag[];
  /** Indicates whether the NAT gateway supports public or private connectivity. */
  connectivityType?: ConnectivityTypeNatGateway;
  /**
   * Indicates whether this is a zonal (single-AZ) or regional (multi-AZ) NAT gateway. A zonal NAT
   * gateway is a NAT Gateway that provides redundancy and scalability within a single availability
   * zone. A regional NAT gateway is a single NAT Gateway that works across multiple availability
   * zones (AZs) in your VPC, providing redundancy, scalability and availability across all the AZs
   * in a Region. For more information, see Regional NAT gateways for automatic multi-AZ expansion
   * in the Amazon VPC User Guide.
   */
  availabilityMode?: AvailabilityModeNatGateway;
  /**
   * For regional NAT gateways only: Indicates whether Amazon Web Services automatically allocates
   * additional Elastic IP addresses (EIPs) in an AZ when the NAT gateway needs more ports due to
   * increased concurrent connections to a single destination from that AZ. For more information,
   * see Regional NAT gateways for automatic multi-AZ expansion in the Amazon VPC User Guide.
   */
  autoScalingIps?: AutoScalingIps;
  /**
   * For regional NAT gateways only: Indicates whether Amazon Web Services automatically manages AZ
   * coverage. When enabled, the NAT gateway associates EIPs in all AZs where your VPC has subnets
   * to handle outbound NAT traffic, expands to new AZs when you create subnets there, and retracts
   * from AZs where you've removed all subnets. When disabled, you must manually manage which AZs
   * the NAT gateway supports and their corresponding EIPs. A regional NAT gateway is a single NAT
   * Gateway that works across multiple availability zones (AZs) in your VPC, providing redundancy,
   * scalability and availability acros
   */
  autoProvisionZones?: AutoProvisionZones;
  /**
   * The proxy appliances attached to the NAT Gateway for filtering and inspecting traffic to
   * prevent data exfiltration.
   */
  attachedAppliances?: NatGatewayAttachedAppliance[];
  /** For regional NAT gateways only, this is the ID of the NAT gateway. */
  routeTableId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewaySchema: Schema<NatGateway> = s.object<NatGateway>(
  {
    createTime: s.optional(s.dateTime()),
    deleteTime: s.optional(s.dateTime()),
    failureCode: s.optional(s.string()),
    failureMessage: s.optional(s.string()),
    natGatewayAddresses: s.optional(s.array(s.lazy(() => natGatewayAddressSchema))),
    natGatewayId: s.optional(s.string()),
    provisionedBandwidth: s.optional(s.lazy(() => provisionedBandwidthSchema)),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudNatGatewayApiSchema)),
    subnetId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    connectivityType: s.optional(s.lazy(() => connectivityTypeNatGatewaySchema)),
    availabilityMode: s.optional(s.lazy(() => availabilityModeNatGatewaySchema)),
    autoScalingIps: s.optional(s.lazy(() => autoScalingIpsSchema)),
    autoProvisionZones: s.optional(s.lazy(() => autoProvisionZonesSchema)),
    attachedAppliances: s.optional(s.array(s.lazy(() => natGatewayAttachedApplianceSchema))),
    routeTableId: s.optional(s.string()),
    _keysMap: {
      createTime: "CreateTime",
      deleteTime: "DeleteTime",
      failureCode: "FailureCode",
      failureMessage: "FailureMessage",
      natGatewayAddresses: "NatGatewayAddresses",
      natGatewayId: "NatGatewayId",
      provisionedBandwidth: "ProvisionedBandwidth",
      state: "State",
      subnetId: "SubnetId",
      vpcId: "VpcId",
      tags: "Tags",
      connectivityType: "ConnectivityType",
      availabilityMode: "AvailabilityMode",
      autoScalingIps: "AutoScalingIps",
      autoProvisionZones: "AutoProvisionZones",
      attachedAppliances: "AttachedAppliances",
      routeTableId: "RouteTableId",
    },
  },
  { additionalProperties: s.json() },
);
