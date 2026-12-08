import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  spreadLevelPlacementGroupSchema,
  type SpreadLevelPlacementGroup,
} from "./spread-level-placement-group.js";
import {
  stateAmazonElasticComputeCloudPlacementGroupApiSchema,
  type StateAmazonElasticComputeCloudPlacementGroupApi,
} from "./state-amazon-elastic-compute-cloud-placement-group-api.js";
import { strategySchema, type Strategy } from "./strategy.js";
import { tagSchema, type Tag } from "./tag.js";

export type PlacementGroup = {
  /** The name of the placement group. */
  groupName?: string;
  /** The state of the placement group. */
  state?: StateAmazonElasticComputeCloudPlacementGroupApi;
  /** The placement strategy. */
  strategy?: Strategy;
  /** The number of partitions. Valid only if strategy is set to partition. */
  partitionCount?: number;
  /** The ID of the placement group. */
  groupId?: string;
  /** Any tags applied to the placement group. */
  tags?: Tag[];
  /** The Amazon Resource Name (ARN) of the placement group. */
  groupArn?: string;
  /**
   * The spread level for the placement group. Only Outpost placement groups can be spread across
   * hosts.
   */
  spreadLevel?: SpreadLevelPlacementGroup;
  /** Reserved for future use. */
  linkedGroupId?: string;
  operator?: OperatorResponse;
  /** The ID of the parent placement group. */
  parentGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementGroupSchema: Schema<PlacementGroup> = s.object<PlacementGroup>(
  {
    groupName: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudPlacementGroupApiSchema)),
    strategy: s.optional(s.lazy(() => strategySchema)),
    partitionCount: s.optional(s.int()),
    groupId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    groupArn: s.optional(s.string()),
    spreadLevel: s.optional(s.lazy(() => spreadLevelPlacementGroupSchema)),
    linkedGroupId: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    parentGroupId: s.optional(s.string()),
    _keysMap: {
      groupName: "GroupName",
      state: "State",
      strategy: "Strategy",
      partitionCount: "PartitionCount",
      groupId: "GroupId",
      tags: "Tags",
      groupArn: "GroupArn",
      spreadLevel: "SpreadLevel",
      linkedGroupId: "LinkedGroupId",
      operator: "Operator",
      parentGroupId: "ParentGroupId",
    },
  },
  { additionalProperties: s.json() },
);
