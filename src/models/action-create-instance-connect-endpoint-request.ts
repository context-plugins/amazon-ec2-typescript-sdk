import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateInstanceConnectEndpointRequest = {
  /** @default "CreateInstanceConnectEndpoint" */
  action?: "CreateInstanceConnectEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the subnet in which to create the EC2 Instance Connect Endpoint. */
  subnetId: string;
  /**
   * One or more security groups to associate with the endpoint. If you don't specify a security
   * group, the default security group for your VPC will be associated with the endpoint.
   */
  securityGroupIds?: string[];
  /**
   * Indicates whether the client IP address is preserved as the source. The following are the
   * possible values. true - Use the client IP address as the source. false - Use the network
   * interface IP address as the source. PreserveClientIp is only supported on IPv4 EC2 Instance
   * Connect Endpoints. To use PreserveClientIp, the value for IpAddressType must be ipv4. Default:
   * false
   */
  preserveClientIp?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** The tags to apply to the EC2 Instance Connect Endpoint during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * The IP address type of the endpoint. If no value is specified, the default value is determined
   * by the IP address type of the subnet: dualstack - If the subnet has both IPv4 and IPv6 CIDRs
   * ipv4 - If the subnet has only IPv4 CIDRs ipv6 - If the subnet has only IPv6 CIDRs
   * PreserveClientIp is only supported on IPv4 EC2 Instance Connect Endpoints. To use
   * PreserveClientIp, the value for IpAddressType must be ipv4.
   */
  ipAddressType?: IpAddressType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateInstanceConnectEndpointRequestSchema: Schema<ActionCreateInstanceConnectEndpointRequest> =
  s.object<ActionCreateInstanceConnectEndpointRequest>(
    {
      action: s.defaulted(s.literal("CreateInstanceConnectEndpoint"), "CreateInstanceConnectEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      subnetId: s.string(),
      securityGroupIds: s.optional(s.array(s.string())),
      preserveClientIp: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        subnetId: "SubnetId",
        securityGroupIds: "SecurityGroupIds",
        preserveClientIp: "PreserveClientIp",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
        ipAddressType: "IpAddressType",
      },
    },
    { additionalProperties: s.json() },
  );
