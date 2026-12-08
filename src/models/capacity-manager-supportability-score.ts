import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scoreSchema, type Score } from "./score.js";

export type CapacityManagerSupportabilityScore = {
  /** The instance type. */
  instanceType?: string;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /**
   * How well the combination can support the requested capacity right now. high means that the
   * combination holds several times the requested amount. medium means that it can cover the
   * request with little to spare. low means that it holds less than the requested amount.
   */
  score?: Score;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityManagerSupportabilityScoreSchema: Schema<CapacityManagerSupportabilityScore> =
  s.object<CapacityManagerSupportabilityScore>(
    {
      instanceType: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      score: s.optional(s.lazy(() => scoreSchema)),
      _keysMap: {
        instanceType: "InstanceType",
        availabilityZoneId: "AvailabilityZoneId",
        score: "Score",
      },
    },
    { additionalProperties: s.json() },
  );
