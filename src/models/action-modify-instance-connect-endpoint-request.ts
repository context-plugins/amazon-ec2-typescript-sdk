import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeVariantRtdrcjSchema,
  type IpAddressTypeVariantRtdrcj,
} from "./ip-address-type-variant-rtdrcj.js";

export type ActionModifyInstanceConnectEndpointRequest = {
  /** @default "ModifyInstanceConnectEndpoint" */
  action?: "ModifyInstanceConnectEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the EC2 Instance Connect Endpoint to modify. */
  instanceConnectEndpointId: string;
  /**
   * The new IP address type for the EC2 Instance Connect Endpoint. PreserveClientIp is only
   * supported on IPv4 EC2 Instance Connect Endpoints. To use PreserveClientIp, the value for
   * IpAddressType must be ipv4.
   */
  ipAddressType?: IpAddressTypeVariantRtdrcj;
  /**
   * Changes the security groups for the EC2 Instance Connect Endpoint. The new set of groups you
   * specify replaces the current set. You must specify at least one group, even if it's just the
   * default security group in the VPC. You must specify the ID of the security group, not the name.
   */
  securityGroupIds?: string[];
  /**
   * Indicates whether the client IP address is preserved as the source when you connect to a
   * resource. The following are the possible values. true - Use the IP address of the client. Your
   * instance must have an IPv4 address. false - Use the IP address of the network interface.
   */
  preserveClientIp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceConnectEndpointRequestSchema: Schema<ActionModifyInstanceConnectEndpointRequest> =
  s.object<ActionModifyInstanceConnectEndpointRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceConnectEndpoint"), "ModifyInstanceConnectEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceConnectEndpointId: s.string(),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeVariantRtdrcjSchema)),
      securityGroupIds: s.optional(s.array(s.string())),
      preserveClientIp: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceConnectEndpointId: "InstanceConnectEndpointId",
        ipAddressType: "IpAddressType",
        securityGroupIds: "SecurityGroupIds",
        preserveClientIp: "PreserveClientIp",
      },
    },
    { additionalProperties: s.json() },
  );
