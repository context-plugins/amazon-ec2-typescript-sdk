import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressTypeSchema, type AddressType } from "./address-type.js";
import {
  associationStatusAmazonElasticComputeCloudOperationsApiSchema,
  type AssociationStatusAmazonElasticComputeCloudOperationsApi,
} from "./association-status-amazon-elastic-compute-cloud-operations-api.js";
import {
  ipamPublicAddressSecurityGroupSchema,
  type IpamPublicAddressSecurityGroup,
} from "./ipam-public-address-security-group.js";
import { ipamPublicAddressTagsSchema, type IpamPublicAddressTags } from "./ipam-public-address-tags.js";
import { serviceSchema, type Service } from "./service.js";

export type IpamDiscoveredPublicAddress = {
  /** The resource discovery ID. */
  ipamResourceDiscoveryId?: string;
  /** The Region of the resource the IP address is assigned to. */
  addressRegion?: string;
  /** The IP address. */
  address?: string;
  /** The ID of the owner of the resource the IP address is assigned to. */
  addressOwnerId?: string;
  /** The allocation ID of the resource the IP address is assigned to. */
  addressAllocationId?: string;
  /** The association status. */
  associationStatus?: AssociationStatusAmazonElasticComputeCloudOperationsApi;
  /** The IP address type. */
  addressType?: AddressType;
  /** The Amazon Web Services service associated with the IP address. */
  service?: Service;
  /** The resource ARN or ID. */
  serviceResource?: string;
  /** The ID of the VPC that the resource with the assigned IP address is in. */
  vpcId?: string;
  /** The ID of the subnet that the resource with the assigned IP address is in. */
  subnetId?: string;
  /** The ID of the public IPv4 pool that the resource with the assigned IP address is from. */
  publicIpv4PoolId?: string;
  /** The network interface ID of the resource with the assigned IP address. */
  networkInterfaceId?: string;
  /** The description of the network interface that IP address is assigned to. */
  networkInterfaceDescription?: string;
  /** The instance ID of the instance the assigned IP address is assigned to. */
  instanceId?: string;
  tags?: IpamPublicAddressTags;
  /**
   * The Availability Zone (AZ) or Local Zone (LZ) network border group that the resource that the
   * IP address is assigned to is in. Defaults to an AZ network border group. For more information
   * on available Local Zones, see Local Zone availability in the Amazon EC2 User Guide.
   */
  networkBorderGroup?: string;
  /** Security groups associated with the resource that the IP address is assigned to. */
  securityGroups?: IpamPublicAddressSecurityGroup[];
  /** The last successful resource discovery time. */
  sampleTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamDiscoveredPublicAddressSchema: Schema<IpamDiscoveredPublicAddress> =
  s.object<IpamDiscoveredPublicAddress>(
    {
      ipamResourceDiscoveryId: s.optional(s.string()),
      addressRegion: s.optional(s.string()),
      address: s.optional(s.string()),
      addressOwnerId: s.optional(s.string()),
      addressAllocationId: s.optional(s.string()),
      associationStatus: s.optional(
        s.lazy(() => associationStatusAmazonElasticComputeCloudOperationsApiSchema),
      ),
      addressType: s.optional(s.lazy(() => addressTypeSchema)),
      service: s.optional(s.lazy(() => serviceSchema)),
      serviceResource: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      publicIpv4PoolId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      networkInterfaceDescription: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      tags: s.optional(s.lazy(() => ipamPublicAddressTagsSchema)),
      networkBorderGroup: s.optional(s.string()),
      securityGroups: s.optional(s.array(s.lazy(() => ipamPublicAddressSecurityGroupSchema))),
      sampleTime: s.optional(s.dateTime()),
      _keysMap: {
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        addressRegion: "AddressRegion",
        address: "Address",
        addressOwnerId: "AddressOwnerId",
        addressAllocationId: "AddressAllocationId",
        associationStatus: "AssociationStatus",
        addressType: "AddressType",
        service: "Service",
        serviceResource: "ServiceResource",
        vpcId: "VpcId",
        subnetId: "SubnetId",
        publicIpv4PoolId: "PublicIpv4PoolId",
        networkInterfaceId: "NetworkInterfaceId",
        networkInterfaceDescription: "NetworkInterfaceDescription",
        instanceId: "InstanceId",
        tags: "Tags",
        networkBorderGroup: "NetworkBorderGroup",
        securityGroups: "SecurityGroups",
        sampleTime: "SampleTime",
      },
    },
    { additionalProperties: s.json() },
  );
