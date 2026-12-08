import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricVariantGyodbkSchema, type MetricVariantGyodbk } from "./metric-variant-gyodbk.js";
import { statisticVariantJxrgguSchema, type StatisticVariantJxrggu } from "./statistic-variant-jxrggu.js";

export type ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest = {
  /** @default "DisableAwsNetworkPerformanceMetricSubscription" */
  action?: "DisableAwsNetworkPerformanceMetricSubscription";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The source Region or Availability Zone that the metric subscription is disabled for. For
   * example, us-east-1.
   */
  source?: string;
  /**
   * The target Region or Availability Zone that the metric subscription is disabled for. For
   * example, eu-north-1.
   */
  destination?: string;
  /** The metric used for the disabled subscription. */
  metric?: MetricVariantGyodbk;
  /** The statistic used for the disabled subscription. */
  statistic?: StatisticVariantJxrggu;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableAwsNetworkPerformanceMetricSubscriptionRequestSchema: Schema<ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest> =
  s.object<ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest>(
    {
      action: s.defaulted(
        s.literal("DisableAwsNetworkPerformanceMetricSubscription"),
        "DisableAwsNetworkPerformanceMetricSubscription",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      source: s.optional(s.string()),
      destination: s.optional(s.string()),
      metric: s.optional(s.lazy(() => metricVariantGyodbkSchema)),
      statistic: s.optional(s.lazy(() => statisticVariantJxrgguSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        source: "Source",
        destination: "Destination",
        metric: "Metric",
        statistic: "Statistic",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
