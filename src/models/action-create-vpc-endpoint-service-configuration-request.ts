import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateVpcEndpointServiceConfigurationRequest = {
  /** @default "CreateVpcEndpointServiceConfiguration" */
  action?: "CreateVpcEndpointServiceConfiguration";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Indicates whether requests from service consumers to create an endpoint to your service must be
   * accepted manually.
   */
  acceptanceRequired?: boolean;
  /**
   * (Interface endpoint configuration) The private DNS name to assign to the VPC endpoint service.
   */
  privateDnsName?: string;
  /** The Amazon Resource Names (ARNs) of the Network Load Balancers. */
  networkLoadBalancerArns?: string[];
  /** The Amazon Resource Names (ARNs) of the Gateway Load Balancers. */
  gatewayLoadBalancerArns?: string[];
  /** The supported IP address types. The possible values are ipv4 and ipv6. */
  supportedIpAddressTypes?: string[];
  /** The Regions from which service consumers can access the service. */
  supportedRegions?: string[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** The tags to associate with the service. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpcEndpointServiceConfigurationRequestSchema: Schema<ActionCreateVpcEndpointServiceConfigurationRequest> =
  s.object<ActionCreateVpcEndpointServiceConfigurationRequest>(
    {
      action: s.defaulted(
        s.literal("CreateVpcEndpointServiceConfiguration"),
        "CreateVpcEndpointServiceConfiguration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      acceptanceRequired: s.optional(s.boolean()),
      privateDnsName: s.optional(s.string()),
      networkLoadBalancerArns: s.optional(s.array(s.string())),
      gatewayLoadBalancerArns: s.optional(s.array(s.string())),
      supportedIpAddressTypes: s.optional(s.array(s.string())),
      supportedRegions: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        acceptanceRequired: "AcceptanceRequired",
        privateDnsName: "PrivateDnsName",
        networkLoadBalancerArns: "NetworkLoadBalancerArns",
        gatewayLoadBalancerArns: "GatewayLoadBalancerArns",
        supportedIpAddressTypes: "SupportedIpAddressTypes",
        supportedRegions: "SupportedRegions",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
