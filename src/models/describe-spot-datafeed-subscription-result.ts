import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  spotDatafeedSubscriptionSchema,
  type SpotDatafeedSubscription,
} from "./spot-datafeed-subscription.js";

export type DescribeSpotDatafeedSubscriptionResult = {
  spotDatafeedSubscription?: SpotDatafeedSubscription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpotDatafeedSubscriptionResultSchema: Schema<DescribeSpotDatafeedSubscriptionResult> =
  s.object<DescribeSpotDatafeedSubscriptionResult>(
    {
      spotDatafeedSubscription: s.optional(s.lazy(() => spotDatafeedSubscriptionSchema)),
      _keysMap: {
        spotDatafeedSubscription: "SpotDatafeedSubscription",
      },
    },
    { additionalProperties: s.json() },
  );
