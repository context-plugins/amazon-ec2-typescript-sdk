import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisAclRuleSchema, type AnalysisAclRule } from "./analysis-acl-rule.js";
import { analysisComponentSchema, type AnalysisComponent } from "./analysis-component.js";
import {
  analysisLoadBalancerListenerSchema,
  type AnalysisLoadBalancerListener,
} from "./analysis-load-balancer-listener.js";
import {
  analysisLoadBalancerTargetSchema,
  type AnalysisLoadBalancerTarget,
} from "./analysis-load-balancer-target.js";
import { analysisRouteTableRouteSchema, type AnalysisRouteTableRoute } from "./analysis-route-table-route.js";
import {
  analysisSecurityGroupRuleSchema,
  type AnalysisSecurityGroupRule,
} from "./analysis-security-group-rule.js";
import {
  analysisTransitGatewayPolicyTableEntrySchema,
  type AnalysisTransitGatewayPolicyTableEntry,
} from "./analysis-transit-gateway-policy-table-entry.js";
import { firewallStatefulRuleSchema, type FirewallStatefulRule } from "./firewall-stateful-rule.js";
import { firewallStatelessRuleSchema, type FirewallStatelessRule } from "./firewall-stateless-rule.js";
import { portRangeSchema, type PortRange } from "./port-range.js";
import {
  transitGatewayRouteTableRouteSchema,
  type TransitGatewayRouteTableRoute,
} from "./transit-gateway-route-table-route.js";

export type Explanation = {
  acl?: AnalysisComponent;
  aclRule?: AnalysisAclRule;
  /** The IPv4 address, in CIDR notation. */
  address?: string;
  /** The IPv4 addresses, in CIDR notation. */
  addresses?: string[];
  attachedTo?: AnalysisComponent;
  /** The Availability Zones. */
  availabilityZones?: string[];
  /** The IDs of the Availability Zones. */
  availabilityZoneIds?: string[];
  /** The CIDR ranges. */
  cidrs?: string[];
  component?: AnalysisComponent;
  customerGateway?: AnalysisComponent;
  destination?: AnalysisComponent;
  destinationVpc?: AnalysisComponent;
  /** The direction. The following are the possible values: egress ingress */
  direction?: string;
  /** The explanation code. */
  explanationCode?: string;
  ingressRouteTable?: AnalysisComponent;
  internetGateway?: AnalysisComponent;
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  classicLoadBalancerListener?: AnalysisLoadBalancerListener;
  /** The listener port of the load balancer. */
  loadBalancerListenerPort?: number;
  loadBalancerTarget?: AnalysisLoadBalancerTarget;
  loadBalancerTargetGroup?: AnalysisComponent;
  /** The target groups. */
  loadBalancerTargetGroups?: AnalysisComponent[];
  /** The target port. */
  loadBalancerTargetPort?: number;
  elasticLoadBalancerListener?: AnalysisComponent;
  /** The missing component. */
  missingComponent?: string;
  natGateway?: AnalysisComponent;
  networkInterface?: AnalysisComponent;
  /** The packet field. */
  packetField?: string;
  vpcPeeringConnection?: AnalysisComponent;
  /** The port. */
  port?: number;
  /** The port ranges. */
  portRanges?: PortRange[];
  prefixList?: AnalysisComponent;
  /** The protocols. */
  protocols?: string[];
  routeTableRoute?: AnalysisRouteTableRoute;
  routeTable?: AnalysisComponent;
  securityGroup?: AnalysisComponent;
  securityGroupRule?: AnalysisSecurityGroupRule;
  /** The security groups. */
  securityGroups?: AnalysisComponent[];
  sourceVpc?: AnalysisComponent;
  /** The state. */
  state?: string;
  subnet?: AnalysisComponent;
  subnetRouteTable?: AnalysisComponent;
  vpc?: AnalysisComponent;
  vpcEndpoint?: AnalysisComponent;
  vpnConnection?: AnalysisComponent;
  vpnGateway?: AnalysisComponent;
  transitGateway?: AnalysisComponent;
  transitGatewayRouteTable?: AnalysisComponent;
  transitGatewayRouteTableRoute?: TransitGatewayRouteTableRoute;
  transitGatewayPolicyTable?: AnalysisComponent;
  transitGatewayPolicyTableEntry?: AnalysisTransitGatewayPolicyTableEntry;
  transitGatewayAttachment?: AnalysisComponent;
  /** The Amazon Web Services account for the component. */
  componentAccount?: string;
  /** The Region for the component. */
  componentRegion?: string;
  firewallStatelessRule?: FirewallStatelessRule;
  firewallStatefulRule?: FirewallStatefulRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const explanationSchema: Schema<Explanation> = s.object<Explanation>(
  {
    acl: s.optional(s.lazy(() => analysisComponentSchema)),
    aclRule: s.optional(s.lazy(() => analysisAclRuleSchema)),
    address: s.optional(s.string()),
    addresses: s.optional(s.array(s.string())),
    attachedTo: s.optional(s.lazy(() => analysisComponentSchema)),
    availabilityZones: s.optional(s.array(s.string())),
    availabilityZoneIds: s.optional(s.array(s.string())),
    cidrs: s.optional(s.array(s.string())),
    component: s.optional(s.lazy(() => analysisComponentSchema)),
    customerGateway: s.optional(s.lazy(() => analysisComponentSchema)),
    destination: s.optional(s.lazy(() => analysisComponentSchema)),
    destinationVpc: s.optional(s.lazy(() => analysisComponentSchema)),
    direction: s.optional(s.string()),
    explanationCode: s.optional(s.string()),
    ingressRouteTable: s.optional(s.lazy(() => analysisComponentSchema)),
    internetGateway: s.optional(s.lazy(() => analysisComponentSchema)),
    loadBalancerArn: s.optional(s.string()),
    classicLoadBalancerListener: s.optional(s.lazy(() => analysisLoadBalancerListenerSchema)),
    loadBalancerListenerPort: s.optional(s.int()),
    loadBalancerTarget: s.optional(s.lazy(() => analysisLoadBalancerTargetSchema)),
    loadBalancerTargetGroup: s.optional(s.lazy(() => analysisComponentSchema)),
    loadBalancerTargetGroups: s.optional(s.array(s.lazy(() => analysisComponentSchema))),
    loadBalancerTargetPort: s.optional(s.int()),
    elasticLoadBalancerListener: s.optional(s.lazy(() => analysisComponentSchema)),
    missingComponent: s.optional(s.string()),
    natGateway: s.optional(s.lazy(() => analysisComponentSchema)),
    networkInterface: s.optional(s.lazy(() => analysisComponentSchema)),
    packetField: s.optional(s.string()),
    vpcPeeringConnection: s.optional(s.lazy(() => analysisComponentSchema)),
    port: s.optional(s.int()),
    portRanges: s.optional(s.array(s.lazy(() => portRangeSchema))),
    prefixList: s.optional(s.lazy(() => analysisComponentSchema)),
    protocols: s.optional(s.array(s.string())),
    routeTableRoute: s.optional(s.lazy(() => analysisRouteTableRouteSchema)),
    routeTable: s.optional(s.lazy(() => analysisComponentSchema)),
    securityGroup: s.optional(s.lazy(() => analysisComponentSchema)),
    securityGroupRule: s.optional(s.lazy(() => analysisSecurityGroupRuleSchema)),
    securityGroups: s.optional(s.array(s.lazy(() => analysisComponentSchema))),
    sourceVpc: s.optional(s.lazy(() => analysisComponentSchema)),
    state: s.optional(s.string()),
    subnet: s.optional(s.lazy(() => analysisComponentSchema)),
    subnetRouteTable: s.optional(s.lazy(() => analysisComponentSchema)),
    vpc: s.optional(s.lazy(() => analysisComponentSchema)),
    vpcEndpoint: s.optional(s.lazy(() => analysisComponentSchema)),
    vpnConnection: s.optional(s.lazy(() => analysisComponentSchema)),
    vpnGateway: s.optional(s.lazy(() => analysisComponentSchema)),
    transitGateway: s.optional(s.lazy(() => analysisComponentSchema)),
    transitGatewayRouteTable: s.optional(s.lazy(() => analysisComponentSchema)),
    transitGatewayRouteTableRoute: s.optional(s.lazy(() => transitGatewayRouteTableRouteSchema)),
    transitGatewayPolicyTable: s.optional(s.lazy(() => analysisComponentSchema)),
    transitGatewayPolicyTableEntry: s.optional(s.lazy(() => analysisTransitGatewayPolicyTableEntrySchema)),
    transitGatewayAttachment: s.optional(s.lazy(() => analysisComponentSchema)),
    componentAccount: s.optional(s.string()),
    componentRegion: s.optional(s.string()),
    firewallStatelessRule: s.optional(s.lazy(() => firewallStatelessRuleSchema)),
    firewallStatefulRule: s.optional(s.lazy(() => firewallStatefulRuleSchema)),
    _keysMap: {
      acl: "Acl",
      aclRule: "AclRule",
      address: "Address",
      addresses: "Addresses",
      attachedTo: "AttachedTo",
      availabilityZones: "AvailabilityZones",
      availabilityZoneIds: "AvailabilityZoneIds",
      cidrs: "Cidrs",
      component: "Component",
      customerGateway: "CustomerGateway",
      destination: "Destination",
      destinationVpc: "DestinationVpc",
      direction: "Direction",
      explanationCode: "ExplanationCode",
      ingressRouteTable: "IngressRouteTable",
      internetGateway: "InternetGateway",
      loadBalancerArn: "LoadBalancerArn",
      classicLoadBalancerListener: "ClassicLoadBalancerListener",
      loadBalancerListenerPort: "LoadBalancerListenerPort",
      loadBalancerTarget: "LoadBalancerTarget",
      loadBalancerTargetGroup: "LoadBalancerTargetGroup",
      loadBalancerTargetGroups: "LoadBalancerTargetGroups",
      loadBalancerTargetPort: "LoadBalancerTargetPort",
      elasticLoadBalancerListener: "ElasticLoadBalancerListener",
      missingComponent: "MissingComponent",
      natGateway: "NatGateway",
      networkInterface: "NetworkInterface",
      packetField: "PacketField",
      vpcPeeringConnection: "VpcPeeringConnection",
      port: "Port",
      portRanges: "PortRanges",
      prefixList: "PrefixList",
      protocols: "Protocols",
      routeTableRoute: "RouteTableRoute",
      routeTable: "RouteTable",
      securityGroup: "SecurityGroup",
      securityGroupRule: "SecurityGroupRule",
      securityGroups: "SecurityGroups",
      sourceVpc: "SourceVpc",
      state: "State",
      subnet: "Subnet",
      subnetRouteTable: "SubnetRouteTable",
      vpc: "Vpc",
      vpcEndpoint: "VpcEndpoint",
      vpnConnection: "VpnConnection",
      vpnGateway: "VpnGateway",
      transitGateway: "TransitGateway",
      transitGatewayRouteTable: "TransitGatewayRouteTable",
      transitGatewayRouteTableRoute: "TransitGatewayRouteTableRoute",
      transitGatewayPolicyTable: "TransitGatewayPolicyTable",
      transitGatewayPolicyTableEntry: "TransitGatewayPolicyTableEntry",
      transitGatewayAttachment: "TransitGatewayAttachment",
      componentAccount: "ComponentAccount",
      componentRegion: "ComponentRegion",
      firewallStatelessRule: "FirewallStatelessRule",
      firewallStatefulRule: "FirewallStatefulRule",
    },
  },
  { additionalProperties: s.json() },
);
