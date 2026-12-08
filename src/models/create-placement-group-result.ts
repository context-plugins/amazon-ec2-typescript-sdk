import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { placementGroupSchema, type PlacementGroup } from "./placement-group.js";

export type CreatePlacementGroupResult = {
  placementGroup?: PlacementGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPlacementGroupResultSchema: Schema<CreatePlacementGroupResult> =
  s.object<CreatePlacementGroupResult>(
    {
      placementGroup: s.optional(s.lazy(() => placementGroupSchema)),
      _keysMap: {
        placementGroup: "PlacementGroup",
      },
    },
    { additionalProperties: s.json() },
  );
