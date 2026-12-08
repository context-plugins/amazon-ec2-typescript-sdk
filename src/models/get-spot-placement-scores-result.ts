import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotPlacementScoreSchema, type SpotPlacementScore } from "./spot-placement-score.js";

export type GetSpotPlacementScoresResult = {
  /**
   * The Spot placement score for the top 10 Regions or Availability Zones, scored on a scale from 1
   * to 10. Each score reflects how likely it is that each Region or Availability Zone will succeed
   * at fulfilling the specified target capacity at the time of the Spot placement score request. A
   * score of 10 means that your Spot capacity request is highly likely to succeed in that Region or
   * Availability Zone. If you request a Spot placement score for Regions, a high score assumes that
   * your fleet request will be configured to use all Availability Zones and the capacity-optimized
   * allocation strategy. If you
   */
  spotPlacementScores?: SpotPlacementScore[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSpotPlacementScoresResultSchema: Schema<GetSpotPlacementScoresResult> =
  s.object<GetSpotPlacementScoresResult>(
    {
      spotPlacementScores: s.optional(s.array(s.lazy(() => spotPlacementScoreSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        spotPlacementScores: "SpotPlacementScores",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
