import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsOptionsSpecificationSchema, type DnsOptionsSpecification } from "./dns-options-specification.js";
import {
  ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema,
  type IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi,
} from "./ip-address-type-amazon-elastic-compute-cloud-vpc-endpoint-api.js";
import { subnetConfigurationSchema, type SubnetConfiguration } from "./subnet-configuration.js";

export type ActionModifyVpcEndpointRequest = {
  /** @default "ModifyVpcEndpoint" */
  action?: "ModifyVpcEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the endpoint. */
  vpcEndpointId: string;
  /**
   * (Gateway endpoint) Specify true to reset the policy document to the default policy. The default
   * policy allows full access to the service.
   */
  resetPolicy?: boolean;
  /**
   * (Interface and gateway endpoints) A policy to attach to the endpoint that controls access to
   * the service. The policy must be in valid JSON format.
   */
  policyDocument?: string;
  /** (Gateway endpoint) The IDs of the route tables to associate with the endpoint. */
  addRouteTableIds?: string[];
  /** (Gateway endpoint) The IDs of the route tables to disassociate from the endpoint. */
  removeRouteTableIds?: string[];
  /**
   * (Interface and Gateway Load Balancer endpoints) The IDs of the subnets in which to serve the
   * endpoint. For a Gateway Load Balancer endpoint, you can specify only one subnet.
   */
  addSubnetIds?: string[];
  /** (Interface endpoint) The IDs of the subnets from which to remove the endpoint. */
  removeSubnetIds?: string[];
  /**
   * (Interface endpoint) The IDs of the security groups to associate with the endpoint network
   * interfaces.
   */
  addSecurityGroupIds?: string[];
  /**
   * (Interface endpoint) The IDs of the security groups to disassociate from the endpoint network
   * interfaces.
   */
  removeSecurityGroupIds?: string[];
  /** The IP address type for the endpoint. */
  ipAddressType?: IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi;
  dnsOptions?: DnsOptionsSpecification;
  /** (Interface endpoint) Indicates whether a private hosted zone is associated with the VPC. */
  privateDnsEnabled?: boolean;
  /** The subnet configurations for the endpoint. */
  subnetConfigurations?: SubnetConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcEndpointRequestSchema: Schema<ActionModifyVpcEndpointRequest> =
  s.object<ActionModifyVpcEndpointRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpcEndpoint"), "ModifyVpcEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcEndpointId: s.string(),
      resetPolicy: s.optional(s.boolean()),
      policyDocument: s.optional(s.string()),
      addRouteTableIds: s.optional(s.array(s.string())),
      removeRouteTableIds: s.optional(s.array(s.string())),
      addSubnetIds: s.optional(s.array(s.string())),
      removeSubnetIds: s.optional(s.array(s.string())),
      addSecurityGroupIds: s.optional(s.array(s.string())),
      removeSecurityGroupIds: s.optional(s.array(s.string())),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema)),
      dnsOptions: s.optional(s.lazy(() => dnsOptionsSpecificationSchema)),
      privateDnsEnabled: s.optional(s.boolean()),
      subnetConfigurations: s.optional(s.array(s.lazy(() => subnetConfigurationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcEndpointId: "VpcEndpointId",
        resetPolicy: "ResetPolicy",
        policyDocument: "PolicyDocument",
        addRouteTableIds: "AddRouteTableIds",
        removeRouteTableIds: "RemoveRouteTableIds",
        addSubnetIds: "AddSubnetIds",
        removeSubnetIds: "RemoveSubnetIds",
        addSecurityGroupIds: "AddSecurityGroupIds",
        removeSecurityGroupIds: "RemoveSecurityGroupIds",
        ipAddressType: "IpAddressType",
        dnsOptions: "DnsOptions",
        privateDnsEnabled: "PrivateDnsEnabled",
        subnetConfigurations: "SubnetConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
