import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregateScoreSchema, type AggregateScore } from "./aggregate-score.js";
import {
  capacityManagerSupportabilityScoreSchema,
  type CapacityManagerSupportabilityScore,
} from "./capacity-manager-supportability-score.js";

export type GetCapacityManagerSupportabilityScoresResult = {
  /**
   * The score for all instance type and Availability Zone combinations in the request together. A
   * high aggregate score with lower individual scores means that no single combination can support
   * the full request, but the combinations together can.
   */
  aggregateScore?: AggregateScore;
  /** The score for each instance type and Availability Zone combination in the request. */
  capacityManagerSupportabilityScores?: CapacityManagerSupportabilityScore[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityManagerSupportabilityScoresResultSchema: Schema<GetCapacityManagerSupportabilityScoresResult> =
  s.object<GetCapacityManagerSupportabilityScoresResult>(
    {
      aggregateScore: s.optional(s.lazy(() => aggregateScoreSchema)),
      capacityManagerSupportabilityScores: s.optional(
        s.array(s.lazy(() => capacityManagerSupportabilityScoreSchema)),
      ),
      _keysMap: {
        aggregateScore: "AggregateScore",
        capacityManagerSupportabilityScores: "CapacityManagerSupportabilityScores",
      },
    },
    { additionalProperties: s.json() },
  );
