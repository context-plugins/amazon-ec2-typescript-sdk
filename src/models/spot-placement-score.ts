import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpotPlacementScore = {
  /** The Region. */
  region?: string;
  /** The Availability Zone. */
  availabilityZoneId?: string;
  /**
   * The placement score, on a scale from 1 to 10. A score of 10 indicates that your Spot request is
   * highly likely to succeed in this Region or Availability Zone. A score of 1 indicates that your
   * Spot request is not likely to succeed.
   */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotPlacementScoreSchema: Schema<SpotPlacementScore> = s.object<SpotPlacementScore>(
  {
    region: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    score: s.optional(s.int()),
    _keysMap: {
      region: "Region",
      availabilityZoneId: "AvailabilityZoneId",
      score: "Score",
    },
  },
  { additionalProperties: s.json() },
);
