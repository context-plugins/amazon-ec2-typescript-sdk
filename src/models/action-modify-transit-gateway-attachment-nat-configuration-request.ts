import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { natGatewaySupportEnableSchema, type NatGatewaySupportEnable } from "./nat-gateway-support-enable.js";
import {
  natSystemRouteSupportVariantBvlxgmSchema,
  type NatSystemRouteSupportVariantBvlxgm,
} from "./nat-system-route-support-variant-bvlxgm.js";
import {
  transitGatewayNatRuleRequestSchema,
  type TransitGatewayNatRuleRequest,
} from "./transit-gateway-nat-rule-request.js";

export type ActionModifyTransitGatewayAttachmentNatConfigurationRequest = {
  /** @default "ModifyTransitGatewayAttachmentNatConfiguration" */
  action?: "ModifyTransitGatewayAttachmentNatConfiguration";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId: string;
  /**
   * Specifies whether to enable or disable NAT gateway support for the attachment. To enable NAT
   * gateway support, the attachment must have at least one NAT gateway rule. You can't modify the
   * NAT configuration while NAT gateway support is enabling or disabling. If you omit this
   * parameter, the current value doesn't change.
   */
  natGatewaySupport?: NatGatewaySupportEnable;
  /**
   * Specifies whether the transit gateway installs routes for the NAT CIDRs in the route tables to
   * which the attachment propagates. For VPC attachments, the transit gateway always installs these
   * routes. You can enable or disable this option only for Amazon Web Services Direct Connect
   * gateway attachments and Site-to-Site VPN attachments that use dynamic routing. For these
   * attachments, the default is enable. If you omit this parameter, the current value doesn't
   * change.
   */
  natSystemRouteSupport?: NatSystemRouteSupportVariantBvlxgm;
  /**
   * The NAT gateway rules for the attachment. The rules that you specify replace all existing NAT
   * gateway rules for the attachment. You can specify up to 50 rules for an attachment. If you omit
   * this parameter, the existing rules don't change. To remove all rules, use ResetNatGatewayRules.
   */
  natGatewayRules?: TransitGatewayNatRuleRequest[];
  /**
   * Specifies whether to remove all NAT gateway rules from the attachment. If you omit this
   * parameter, the transit gateway doesn't remove any rules. You can't specify this parameter
   * together with NatGatewayRules. Because you can't enable NAT gateway support without rules, also
   * set NatGatewaySupport to disable in the same request if NAT gateway support is currently
   * enabled.
   */
  resetNatGatewayRules?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTransitGatewayAttachmentNatConfigurationRequestSchema: Schema<ActionModifyTransitGatewayAttachmentNatConfigurationRequest> =
  s.object<ActionModifyTransitGatewayAttachmentNatConfigurationRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyTransitGatewayAttachmentNatConfiguration"),
        "ModifyTransitGatewayAttachmentNatConfiguration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayAttachmentId: s.string(),
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportEnableSchema)),
      natSystemRouteSupport: s.optional(s.lazy(() => natSystemRouteSupportVariantBvlxgmSchema)),
      natGatewayRules: s.optional(s.array(s.lazy(() => transitGatewayNatRuleRequestSchema))),
      resetNatGatewayRules: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        natGatewaySupport: "NatGatewaySupport",
        natSystemRouteSupport: "NatSystemRouteSupport",
        natGatewayRules: "NatGatewayRules",
        resetNatGatewayRules: "ResetNatGatewayRules",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
