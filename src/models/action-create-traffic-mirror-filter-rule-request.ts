import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
  type RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
} from "./rule-action-amazon-elastic-compute-cloud-traffic-mirror-filter-rule-api.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  trafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
  type TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi,
} from "./traffic-direction-amazon-elastic-compute-cloud-traffic-mirror-filter-rule-api.js";
import {
  trafficMirrorPortRangeRequestSchema,
  type TrafficMirrorPortRangeRequest,
} from "./traffic-mirror-port-range-request.js";

export type ActionCreateTrafficMirrorFilterRuleRequest = {
  /** @default "CreateTrafficMirrorFilterRule" */
  action?: "CreateTrafficMirrorFilterRule";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the filter that this rule is associated with. */
  trafficMirrorFilterId: string;
  /** The type of traffic. */
  trafficDirection: TrafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi;
  /**
   * The number of the Traffic Mirror rule. This number must be unique for each Traffic Mirror rule
   * in a given direction. The rules are processed in ascending order by rule number.
   */
  ruleNumber: number;
  /** The action to take on the filtered traffic. */
  ruleAction: RuleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApi;
  destinationPortRange?: TrafficMirrorPortRangeRequest;
  sourcePortRange?: TrafficMirrorPortRangeRequest;
  /**
   * The protocol, for example UDP, to assign to the Traffic Mirror rule. For information about the
   * protocol value, see Protocol Numbers on the Internet Assigned Numbers Authority (IANA) website.
   */
  protocol?: number;
  /** The destination CIDR block to assign to the Traffic Mirror rule. */
  destinationCidrBlock: string;
  /** The source CIDR block to assign to the Traffic Mirror rule. */
  sourceCidrBlock: string;
  /** The description of the Traffic Mirror rule. */
  description?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Traffic Mirroring tags specifications. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTrafficMirrorFilterRuleRequestSchema: Schema<ActionCreateTrafficMirrorFilterRuleRequest> =
  s.object<ActionCreateTrafficMirrorFilterRuleRequest>(
    {
      action: s.defaulted(s.literal("CreateTrafficMirrorFilterRule"), "CreateTrafficMirrorFilterRule"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorFilterId: s.string(),
      trafficDirection: trafficDirectionAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
      ruleNumber: s.int(),
      ruleAction: ruleActionAmazonElasticComputeCloudTrafficMirrorFilterRuleApiSchema,
      destinationPortRange: s.optional(s.lazy(() => trafficMirrorPortRangeRequestSchema)),
      sourcePortRange: s.optional(s.lazy(() => trafficMirrorPortRangeRequestSchema)),
      protocol: s.optional(s.int()),
      destinationCidrBlock: s.string(),
      sourceCidrBlock: s.string(),
      description: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        trafficDirection: "TrafficDirection",
        ruleNumber: "RuleNumber",
        ruleAction: "RuleAction",
        destinationPortRange: "DestinationPortRange",
        sourcePortRange: "SourcePortRange",
        protocol: "Protocol",
        destinationCidrBlock: "DestinationCidrBlock",
        sourceCidrBlock: "SourceCidrBlock",
        description: "Description",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
