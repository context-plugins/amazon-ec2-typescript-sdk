import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricVariantUomtvgSchema, type MetricVariantUomtvg } from "./metric-variant-uomtvg.js";
import { statisticVariantNvgwawSchema, type StatisticVariantNvgwaw } from "./statistic-variant-nvgwaw.js";

export type EnableAwsNetworkPerformanceMetricSubscriptionRequest = {
  /**
   * The source Region (like us-east-1) or Availability Zone ID (like use1-az1) that the metric
   * subscription is enabled for. If you use Availability Zone IDs, the Source and Destination
   * Availability Zones must be in the same Region.
   */
  source?: string;
  /**
   * The target Region (like us-east-2) or Availability Zone ID (like use2-az2) that the metric
   * subscription is enabled for. If you use Availability Zone IDs, the Source and Destination
   * Availability Zones must be in the same Region.
   */
  destination?: string;
  /** The metric used for the enabled subscription. */
  metric?: MetricVariantUomtvg;
  /** The statistic used for the enabled subscription. */
  statistic?: StatisticVariantNvgwaw;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableAwsNetworkPerformanceMetricSubscriptionRequestSchema: Schema<EnableAwsNetworkPerformanceMetricSubscriptionRequest> =
  s.object<EnableAwsNetworkPerformanceMetricSubscriptionRequest>(
    {
      source: s.optional(s.string()),
      destination: s.optional(s.string()),
      metric: s.optional(s.lazy(() => metricVariantUomtvgSchema)),
      statistic: s.optional(s.lazy(() => statisticVariantNvgwawSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        source: "Source",
        destination: "Destination",
        metric: "Metric",
        statistic: "Statistic",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
