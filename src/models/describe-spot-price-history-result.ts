import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotPriceSchema, type SpotPrice } from "./spot-price.js";

export type DescribeSpotPriceHistoryResult = {
  /**
   * The token to include in another request to get the next page of items. This value is an empty
   * string ("") or null when there are no more items to return.
   */
  nextToken?: string;
  /** The historical Spot prices. */
  spotPriceHistory?: SpotPrice[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpotPriceHistoryResultSchema: Schema<DescribeSpotPriceHistoryResult> =
  s.object<DescribeSpotPriceHistoryResult>(
    {
      nextToken: s.optional(s.string()),
      spotPriceHistory: s.optional(s.array(s.lazy(() => spotPriceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        spotPriceHistory: "SpotPriceHistory",
      },
    },
    { additionalProperties: s.json() },
  );
