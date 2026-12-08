import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of network interface. */
export const InterfaceTypeNetworkInterface = {
  Interface: "interface",
  NatGateway: "natGateway",
  Efa: "efa",
  EfaOnly: "efa-only",
  Trunk: "trunk",
  LoadBalancer: "load_balancer",
  NetworkLoadBalancer: "network_load_balancer",
  VpcEndpoint: "vpc_endpoint",
  Branch: "branch",
  TransitGateway: "transit_gateway",
  Lambda: "lambda",
  Quicksight: "quicksight",
  GlobalAcceleratorManaged: "global_accelerator_managed",
  ApiGatewayManaged: "api_gateway_managed",
  GatewayLoadBalancer: "gateway_load_balancer",
  GatewayLoadBalancerEndpoint: "gateway_load_balancer_endpoint",
  IotRulesManaged: "iot_rules_managed",
  AwsCodestarConnectionsManaged: "aws_codestar_connections_managed",
} as const;
export type InterfaceTypeNetworkInterface =
  | (typeof InterfaceTypeNetworkInterface)[keyof typeof InterfaceTypeNetworkInterface]
  | (string & {});

export const interfaceTypeNetworkInterfaceSchema: EnumSchema<InterfaceTypeNetworkInterface> =
  s.enumOf<InterfaceTypeNetworkInterface>(InterfaceTypeNetworkInterface);
