import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketTypeSchema, type MarketType } from "./market-type.js";

export type ReservedCapacityFallbackOptionsRequest = {
  /**
   * The instance purchasing options to fall back to when the reserved capacity is not enough to
   * meet the target capacity. The only supported value is on-demand, which launches On-Demand
   * Instances to fulfill the remaining target capacity.
   */
  marketTypes?: MarketType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedCapacityFallbackOptionsRequestSchema: Schema<ReservedCapacityFallbackOptionsRequest> =
  s.object<ReservedCapacityFallbackOptionsRequest>(
    {
      marketTypes: s.optional(s.array(s.lazy(() => marketTypeSchema))),
      _keysMap: {
        marketTypes: "MarketTypes",
      },
    },
    { additionalProperties: s.json() },
  );
