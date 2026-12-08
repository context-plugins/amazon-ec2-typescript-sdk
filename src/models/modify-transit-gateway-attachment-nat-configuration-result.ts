import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportVariantNycemjSchema,
  type NatGatewaySupportVariantNycemj,
} from "./nat-gateway-support-variant-nycemj.js";
import { natSystemRouteSupportSchema, type NatSystemRouteSupport } from "./nat-system-route-support.js";
import { transitGatewayNatRuleSchema, type TransitGatewayNatRule } from "./transit-gateway-nat-rule.js";

export type ModifyTransitGatewayAttachmentNatConfigurationResult = {
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The state of NAT gateway support for the attachment. */
  natGatewaySupport?: NatGatewaySupportVariantNycemj;
  /**
   * Specifies whether the transit gateway installs routes for the NAT CIDRs in the route tables to
   * which the attachment propagates.
   */
  natSystemRouteSupport?: NatSystemRouteSupport;
  /** The NAT gateway rules for the attachment. */
  natGatewayRules?: TransitGatewayNatRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTransitGatewayAttachmentNatConfigurationResultSchema: Schema<ModifyTransitGatewayAttachmentNatConfigurationResult> =
  s.object<ModifyTransitGatewayAttachmentNatConfigurationResult>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportVariantNycemjSchema)),
      natSystemRouteSupport: s.optional(s.lazy(() => natSystemRouteSupportSchema)),
      natGatewayRules: s.optional(s.array(s.lazy(() => transitGatewayNatRuleSchema))),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        natGatewaySupport: "NatGatewaySupport",
        natSystemRouteSupport: "NatSystemRouteSupport",
        natGatewayRules: "NatGatewayRules",
      },
    },
    { additionalProperties: s.json() },
  );
