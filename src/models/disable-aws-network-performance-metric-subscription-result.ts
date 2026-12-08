import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableAwsNetworkPerformanceMetricSubscriptionResult = {
  /** Indicates whether the unsubscribe action was successful. */
  output?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableAwsNetworkPerformanceMetricSubscriptionResultSchema: Schema<DisableAwsNetworkPerformanceMetricSubscriptionResult> =
  s.object<DisableAwsNetworkPerformanceMetricSubscriptionResult>(
    {
      output: s.optional(s.boolean()),
      _keysMap: {
        output: "Output",
      },
    },
    { additionalProperties: s.json() },
  );
