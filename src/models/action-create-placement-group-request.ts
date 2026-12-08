import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorRequestSchema, type OperatorRequest } from "./operator-request.js";
import { spreadLevelSchema, type SpreadLevel } from "./spread-level.js";
import { strategySchema, type Strategy } from "./strategy.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreatePlacementGroupRequest = {
  /** @default "CreatePlacementGroup" */
  action?: "CreatePlacementGroup";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The number of partitions. Valid only when Strategy is set to partition. */
  partitionCount?: number;
  /** The tags to apply to the new placement group. */
  tagSpecifications?: TagSpecification[];
  /**
   * Determines how placement groups spread instances. Host – You can use host only with Outpost
   * placement groups. Rack – No usage restrictions.
   */
  spreadLevel?: SpreadLevel;
  /** Reserved for future use. */
  linkedGroupId?: string;
  operator?: OperatorRequest;
  /** The ID of a parent placement group. Valid only when Strategy is set to cluster. */
  parentGroupId?: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A name for the placement group. Must be unique within the scope of your account for the Region.
   * Constraints: Up to 255 ASCII characters
   */
  groupName?: string;
  /** The placement strategy. */
  strategy?: Strategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreatePlacementGroupRequestSchema: Schema<ActionCreatePlacementGroupRequest> =
  s.object<ActionCreatePlacementGroupRequest>(
    {
      action: s.defaulted(s.literal("CreatePlacementGroup"), "CreatePlacementGroup"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      partitionCount: s.optional(s.int()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      spreadLevel: s.optional(s.lazy(() => spreadLevelSchema)),
      linkedGroupId: s.optional(s.string()),
      operator: s.optional(s.lazy(() => operatorRequestSchema)),
      parentGroupId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      groupName: s.optional(s.string()),
      strategy: s.optional(s.lazy(() => strategySchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        partitionCount: "PartitionCount",
        tagSpecifications: "TagSpecifications",
        spreadLevel: "SpreadLevel",
        linkedGroupId: "LinkedGroupId",
        operator: "Operator",
        parentGroupId: "ParentGroupId",
        dryRun: "DryRun",
        groupName: "GroupName",
        strategy: "Strategy",
      },
    },
    { additionalProperties: s.json() },
  );
