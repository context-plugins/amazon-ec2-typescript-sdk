import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The spread level for the placement group. Only Outpost placement groups can be spread across
 * hosts.
 */
export const SpreadLevelPlacementGroup = {
  Host: "host",
  Rack: "rack",
} as const;
export type SpreadLevelPlacementGroup =
  | (typeof SpreadLevelPlacementGroup)[keyof typeof SpreadLevelPlacementGroup]
  | (string & {});

export const spreadLevelPlacementGroupSchema: EnumSchema<SpreadLevelPlacementGroup> =
  s.enumOf<SpreadLevelPlacementGroup>(SpreadLevelPlacementGroup);
