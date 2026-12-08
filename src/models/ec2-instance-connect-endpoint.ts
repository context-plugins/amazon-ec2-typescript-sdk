import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceConnectEndpointPublicDnsNamesSchema,
  type InstanceConnectEndpointPublicDnsNames,
} from "./instance-connect-endpoint-public-dns-names.js";
import {
  ipAddressTypeEc2InstanceConnectEndpointSchema,
  type IpAddressTypeEc2InstanceConnectEndpoint,
} from "./ip-address-type-ec2-instance-connect-endpoint.js";
import {
  stateAmazonElasticComputeCloudInstanceConnectEndpointApiSchema,
  type StateAmazonElasticComputeCloudInstanceConnectEndpointApi,
} from "./state-amazon-elastic-compute-cloud-instance-connect-endpoint-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Ec2InstanceConnectEndpoint = {
  /** The ID of the Amazon Web Services account that created the EC2 Instance Connect Endpoint. */
  ownerId?: string;
  /** The ID of the EC2 Instance Connect Endpoint. */
  instanceConnectEndpointId?: string;
  /** The Amazon Resource Name (ARN) of the EC2 Instance Connect Endpoint. */
  instanceConnectEndpointArn?: string;
  /** The current state of the EC2 Instance Connect Endpoint. */
  state?: StateAmazonElasticComputeCloudInstanceConnectEndpointApi;
  /**
   * The message for the current state of the EC2 Instance Connect Endpoint. Can include a failure
   * message.
   */
  stateMessage?: string;
  /** The DNS name of the EC2 Instance Connect Endpoint. */
  dnsName?: string;
  /**
   * The Federal Information Processing Standards (FIPS) compliant DNS name of the EC2 Instance
   * Connect Endpoint.
   */
  fipsDnsName?: string;
  /**
   * The ID of the elastic network interface that Amazon EC2 automatically created when creating the
   * EC2 Instance Connect Endpoint.
   */
  networkInterfaceIds?: string[];
  /** The ID of the VPC in which the EC2 Instance Connect Endpoint was created. */
  vpcId?: string;
  /** The Availability Zone of the EC2 Instance Connect Endpoint. */
  availabilityZone?: string;
  /** The date and time that the EC2 Instance Connect Endpoint was created. */
  createdAt?: Date;
  /** The ID of the subnet in which the EC2 Instance Connect Endpoint was created. */
  subnetId?: string;
  /**
   * Indicates whether your client's IP address is preserved as the source when you connect to a
   * resource. The following are the possible values. true - Use the IP address of the client. Your
   * instance must have an IPv4 address. false - Use the IP address of the network interface.
   * Default: false
   */
  preserveClientIp?: boolean;
  /**
   * The security groups associated with the endpoint. If you didn't specify a security group, the
   * default security group for your VPC is associated with the endpoint.
   */
  securityGroupIds?: string[];
  /** The tags assigned to the EC2 Instance Connect Endpoint. */
  tags?: Tag[];
  /** The IP address type of the endpoint. */
  ipAddressType?: IpAddressTypeEc2InstanceConnectEndpoint;
  publicDnsNames?: InstanceConnectEndpointPublicDnsNames;
  /** The ID of the Availability Zone of the EC2 Instance Connect Endpoint. */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceConnectEndpointSchema: Schema<Ec2InstanceConnectEndpoint> =
  s.object<Ec2InstanceConnectEndpoint>(
    {
      ownerId: s.optional(s.string()),
      instanceConnectEndpointId: s.optional(s.string()),
      instanceConnectEndpointArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudInstanceConnectEndpointApiSchema)),
      stateMessage: s.optional(s.string()),
      dnsName: s.optional(s.string()),
      fipsDnsName: s.optional(s.string()),
      networkInterfaceIds: s.optional(s.array(s.string())),
      vpcId: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      subnetId: s.optional(s.string()),
      preserveClientIp: s.optional(s.boolean()),
      securityGroupIds: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeEc2InstanceConnectEndpointSchema)),
      publicDnsNames: s.optional(s.lazy(() => instanceConnectEndpointPublicDnsNamesSchema)),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        ownerId: "OwnerId",
        instanceConnectEndpointId: "InstanceConnectEndpointId",
        instanceConnectEndpointArn: "InstanceConnectEndpointArn",
        state: "State",
        stateMessage: "StateMessage",
        dnsName: "DnsName",
        fipsDnsName: "FipsDnsName",
        networkInterfaceIds: "NetworkInterfaceIds",
        vpcId: "VpcId",
        availabilityZone: "AvailabilityZone",
        createdAt: "CreatedAt",
        subnetId: "SubnetId",
        preserveClientIp: "PreserveClientIp",
        securityGroupIds: "SecurityGroupIds",
        tags: "Tags",
        ipAddressType: "IpAddressType",
        publicDnsNames: "PublicDnsNames",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
