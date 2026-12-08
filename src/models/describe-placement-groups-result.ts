import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { placementGroupSchema, type PlacementGroup } from "./placement-group.js";

export type DescribePlacementGroupsResult = {
  /** Information about the placement groups. */
  placementGroups?: PlacementGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePlacementGroupsResultSchema: Schema<DescribePlacementGroupsResult> =
  s.object<DescribePlacementGroupsResult>(
    {
      placementGroups: s.optional(s.array(s.lazy(() => placementGroupSchema))),
      _keysMap: {
        placementGroups: "PlacementGroups",
      },
    },
    { additionalProperties: s.json() },
  );
