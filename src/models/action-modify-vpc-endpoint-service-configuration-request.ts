import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVpcEndpointServiceConfigurationRequest = {
  /** @default "ModifyVpcEndpointServiceConfiguration" */
  action?: "ModifyVpcEndpointServiceConfiguration";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the service. */
  serviceId: string;
  /** (Interface endpoint configuration) The private DNS name to assign to the endpoint service. */
  privateDnsName?: string;
  /** (Interface endpoint configuration) Removes the private DNS name of the endpoint service. */
  removePrivateDnsName?: boolean;
  /** Indicates whether requests to create an endpoint to the service must be accepted. */
  acceptanceRequired?: boolean;
  /**
   * The Amazon Resource Names (ARNs) of Network Load Balancers to add to the service configuration.
   */
  addNetworkLoadBalancerArns?: string[];
  /**
   * The Amazon Resource Names (ARNs) of Network Load Balancers to remove from the service
   * configuration.
   */
  removeNetworkLoadBalancerArns?: string[];
  /**
   * The Amazon Resource Names (ARNs) of Gateway Load Balancers to add to the service configuration.
   */
  addGatewayLoadBalancerArns?: string[];
  /**
   * The Amazon Resource Names (ARNs) of Gateway Load Balancers to remove from the service
   * configuration.
   */
  removeGatewayLoadBalancerArns?: string[];
  /** The IP address types to add to the service configuration. */
  addSupportedIpAddressTypes?: string[];
  /** The IP address types to remove from the service configuration. */
  removeSupportedIpAddressTypes?: string[];
  /** The supported Regions to add to the service configuration. */
  addSupportedRegions?: string[];
  /** The supported Regions to remove from the service configuration. */
  removeSupportedRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcEndpointServiceConfigurationRequestSchema: Schema<ActionModifyVpcEndpointServiceConfigurationRequest> =
  s.object<ActionModifyVpcEndpointServiceConfigurationRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVpcEndpointServiceConfiguration"),
        "ModifyVpcEndpointServiceConfiguration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      privateDnsName: s.optional(s.string()),
      removePrivateDnsName: s.optional(s.boolean()),
      acceptanceRequired: s.optional(s.boolean()),
      addNetworkLoadBalancerArns: s.optional(s.array(s.string())),
      removeNetworkLoadBalancerArns: s.optional(s.array(s.string())),
      addGatewayLoadBalancerArns: s.optional(s.array(s.string())),
      removeGatewayLoadBalancerArns: s.optional(s.array(s.string())),
      addSupportedIpAddressTypes: s.optional(s.array(s.string())),
      removeSupportedIpAddressTypes: s.optional(s.array(s.string())),
      addSupportedRegions: s.optional(s.array(s.string())),
      removeSupportedRegions: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceId: "ServiceId",
        privateDnsName: "PrivateDnsName",
        removePrivateDnsName: "RemovePrivateDnsName",
        acceptanceRequired: "AcceptanceRequired",
        addNetworkLoadBalancerArns: "AddNetworkLoadBalancerArns",
        removeNetworkLoadBalancerArns: "RemoveNetworkLoadBalancerArns",
        addGatewayLoadBalancerArns: "AddGatewayLoadBalancerArns",
        removeGatewayLoadBalancerArns: "RemoveGatewayLoadBalancerArns",
        addSupportedIpAddressTypes: "AddSupportedIpAddressTypes",
        removeSupportedIpAddressTypes: "RemoveSupportedIpAddressTypes",
        addSupportedRegions: "AddSupportedRegions",
        removeSupportedRegions: "RemoveSupportedRegions",
      },
    },
    { additionalProperties: s.json() },
  );
