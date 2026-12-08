import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalDetailSchema, type AdditionalDetail } from "./additional-detail.js";
import { analysisAclRuleSchema, type AnalysisAclRule } from "./analysis-acl-rule.js";
import { analysisComponentSchema, type AnalysisComponent } from "./analysis-component.js";
import { analysisPacketHeaderSchema, type AnalysisPacketHeader } from "./analysis-packet-header.js";
import { analysisRouteTableRouteSchema, type AnalysisRouteTableRoute } from "./analysis-route-table-route.js";
import {
  analysisSecurityGroupRuleSchema,
  type AnalysisSecurityGroupRule,
} from "./analysis-security-group-rule.js";
import {
  analysisTransitGatewayPolicyTableEntrySchema,
  type AnalysisTransitGatewayPolicyTableEntry,
} from "./analysis-transit-gateway-policy-table-entry.js";
import { explanationSchema, type Explanation } from "./explanation.js";
import { firewallStatefulRuleSchema, type FirewallStatefulRule } from "./firewall-stateful-rule.js";
import { firewallStatelessRuleSchema, type FirewallStatelessRule } from "./firewall-stateless-rule.js";
import {
  transitGatewayRouteTableRouteSchema,
  type TransitGatewayRouteTableRoute,
} from "./transit-gateway-route-table-route.js";

export type PathComponent = {
  /** The sequence number. */
  sequenceNumber?: number;
  aclRule?: AnalysisAclRule;
  attachedTo?: AnalysisComponent;
  component?: AnalysisComponent;
  destinationVpc?: AnalysisComponent;
  outboundHeader?: AnalysisPacketHeader;
  inboundHeader?: AnalysisPacketHeader;
  routeTableRoute?: AnalysisRouteTableRoute;
  securityGroupRule?: AnalysisSecurityGroupRule;
  sourceVpc?: AnalysisComponent;
  subnet?: AnalysisComponent;
  vpc?: AnalysisComponent;
  /** The additional details. */
  additionalDetails?: AdditionalDetail[];
  transitGateway?: AnalysisComponent;
  transitGatewayRouteTableRoute?: TransitGatewayRouteTableRoute;
  transitGatewayPolicyTableEntry?: AnalysisTransitGatewayPolicyTableEntry;
  /** The explanation codes. */
  explanations?: Explanation[];
  elasticLoadBalancerListener?: AnalysisComponent;
  firewallStatelessRule?: FirewallStatelessRule;
  firewallStatefulRule?: FirewallStatefulRule;
  /** The name of the VPC endpoint service. */
  serviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathComponentSchema: Schema<PathComponent> = s.object<PathComponent>(
  {
    sequenceNumber: s.optional(s.int()),
    aclRule: s.optional(s.lazy(() => analysisAclRuleSchema)),
    attachedTo: s.optional(s.lazy(() => analysisComponentSchema)),
    component: s.optional(s.lazy(() => analysisComponentSchema)),
    destinationVpc: s.optional(s.lazy(() => analysisComponentSchema)),
    outboundHeader: s.optional(s.lazy(() => analysisPacketHeaderSchema)),
    inboundHeader: s.optional(s.lazy(() => analysisPacketHeaderSchema)),
    routeTableRoute: s.optional(s.lazy(() => analysisRouteTableRouteSchema)),
    securityGroupRule: s.optional(s.lazy(() => analysisSecurityGroupRuleSchema)),
    sourceVpc: s.optional(s.lazy(() => analysisComponentSchema)),
    subnet: s.optional(s.lazy(() => analysisComponentSchema)),
    vpc: s.optional(s.lazy(() => analysisComponentSchema)),
    additionalDetails: s.optional(s.array(s.lazy(() => additionalDetailSchema))),
    transitGateway: s.optional(s.lazy(() => analysisComponentSchema)),
    transitGatewayRouteTableRoute: s.optional(s.lazy(() => transitGatewayRouteTableRouteSchema)),
    transitGatewayPolicyTableEntry: s.optional(s.lazy(() => analysisTransitGatewayPolicyTableEntrySchema)),
    explanations: s.optional(s.array(s.lazy(() => explanationSchema))),
    elasticLoadBalancerListener: s.optional(s.lazy(() => analysisComponentSchema)),
    firewallStatelessRule: s.optional(s.lazy(() => firewallStatelessRuleSchema)),
    firewallStatefulRule: s.optional(s.lazy(() => firewallStatefulRuleSchema)),
    serviceName: s.optional(s.string()),
    _keysMap: {
      sequenceNumber: "SequenceNumber",
      aclRule: "AclRule",
      attachedTo: "AttachedTo",
      component: "Component",
      destinationVpc: "DestinationVpc",
      outboundHeader: "OutboundHeader",
      inboundHeader: "InboundHeader",
      routeTableRoute: "RouteTableRoute",
      securityGroupRule: "SecurityGroupRule",
      sourceVpc: "SourceVpc",
      subnet: "Subnet",
      vpc: "Vpc",
      additionalDetails: "AdditionalDetails",
      transitGateway: "TransitGateway",
      transitGatewayRouteTableRoute: "TransitGatewayRouteTableRoute",
      transitGatewayPolicyTableEntry: "TransitGatewayPolicyTableEntry",
      explanations: "Explanations",
      elasticLoadBalancerListener: "ElasticLoadBalancerListener",
      firewallStatelessRule: "FirewallStatelessRule",
      firewallStatefulRule: "FirewallStatefulRule",
      serviceName: "ServiceName",
    },
  },
  { additionalProperties: s.json() },
);
