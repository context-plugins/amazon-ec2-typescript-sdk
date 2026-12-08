import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlacementResponse = {
  /** The name of the placement group that the instance is in. */
  groupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementResponseSchema: Schema<PlacementResponse> = s.object<PlacementResponse>(
  {
    groupName: s.optional(s.string()),
    _keysMap: {
      groupName: "GroupName",
    },
  },
  { additionalProperties: s.json() },
);
