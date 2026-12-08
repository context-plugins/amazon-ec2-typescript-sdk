import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionSchema, type Subscription } from "./subscription.js";

export type DescribeAwsNetworkPerformanceMetricSubscriptionsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Describes the current Infrastructure Performance subscriptions. */
  subscriptions?: Subscription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAwsNetworkPerformanceMetricSubscriptionsResultSchema: Schema<DescribeAwsNetworkPerformanceMetricSubscriptionsResult> =
  s.object<DescribeAwsNetworkPerformanceMetricSubscriptionsResult>(
    {
      nextToken: s.optional(s.string()),
      subscriptions: s.optional(s.array(s.lazy(() => subscriptionSchema))),
      _keysMap: {
        nextToken: "NextToken",
        subscriptions: "Subscriptions",
      },
    },
    { additionalProperties: s.json() },
  );
