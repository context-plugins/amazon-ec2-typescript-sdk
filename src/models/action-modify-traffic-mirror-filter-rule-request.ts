import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { removeFieldSchema, type RemoveField } from "./remove-field.js";
import { ruleActionVariantHsxsjkSchema, type RuleActionVariantHsxsjk } from "./rule-action-variant-hsxsjk.js";
import {
  trafficDirectionVariantAdwutuSchema,
  type TrafficDirectionVariantAdwutu,
} from "./traffic-direction-variant-adwutu.js";
import {
  trafficMirrorPortRangeRequestSchema,
  type TrafficMirrorPortRangeRequest,
} from "./traffic-mirror-port-range-request.js";

export type ActionModifyTrafficMirrorFilterRuleRequest = {
  /** @default "ModifyTrafficMirrorFilterRule" */
  action?: "ModifyTrafficMirrorFilterRule";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Traffic Mirror rule. */
  trafficMirrorFilterRuleId: string;
  /** The type of traffic to assign to the rule. */
  trafficDirection?: TrafficDirectionVariantAdwutu;
  /**
   * The number of the Traffic Mirror rule. This number must be unique for each Traffic Mirror rule
   * in a given direction. The rules are processed in ascending order by rule number.
   */
  ruleNumber?: number;
  /** The action to assign to the rule. */
  ruleAction?: RuleActionVariantHsxsjk;
  destinationPortRange?: TrafficMirrorPortRangeRequest;
  sourcePortRange?: TrafficMirrorPortRangeRequest;
  /** The protocol, for example TCP, to assign to the Traffic Mirror rule. */
  protocol?: number;
  /** The destination CIDR block to assign to the Traffic Mirror rule. */
  destinationCidrBlock?: string;
  /** The source CIDR block to assign to the Traffic Mirror rule. */
  sourceCidrBlock?: string;
  /** The description to assign to the Traffic Mirror rule. */
  description?: string;
  /**
   * The properties that you want to remove from the Traffic Mirror filter rule. When you remove a
   * property from a Traffic Mirror filter rule, the property is set to the default.
   */
  removeFields?: RemoveField[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTrafficMirrorFilterRuleRequestSchema: Schema<ActionModifyTrafficMirrorFilterRuleRequest> =
  s.object<ActionModifyTrafficMirrorFilterRuleRequest>(
    {
      action: s.defaulted(s.literal("ModifyTrafficMirrorFilterRule"), "ModifyTrafficMirrorFilterRule"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorFilterRuleId: s.string(),
      trafficDirection: s.optional(s.lazy(() => trafficDirectionVariantAdwutuSchema)),
      ruleNumber: s.optional(s.int()),
      ruleAction: s.optional(s.lazy(() => ruleActionVariantHsxsjkSchema)),
      destinationPortRange: s.optional(s.lazy(() => trafficMirrorPortRangeRequestSchema)),
      sourcePortRange: s.optional(s.lazy(() => trafficMirrorPortRangeRequestSchema)),
      protocol: s.optional(s.int()),
      destinationCidrBlock: s.optional(s.string()),
      sourceCidrBlock: s.optional(s.string()),
      description: s.optional(s.string()),
      removeFields: s.optional(s.array(s.lazy(() => removeFieldSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorFilterRuleId: "TrafficMirrorFilterRuleId",
        trafficDirection: "TrafficDirection",
        ruleNumber: "RuleNumber",
        ruleAction: "RuleAction",
        destinationPortRange: "DestinationPortRange",
        sourcePortRange: "SourcePortRange",
        protocol: "Protocol",
        destinationCidrBlock: "DestinationCidrBlock",
        sourceCidrBlock: "SourceCidrBlock",
        description: "Description",
        removeFields: "RemoveFields",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
