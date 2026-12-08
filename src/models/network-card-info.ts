import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interfaceTypeAmazonElasticComputeCloudOperationsApiSchema,
  type InterfaceTypeAmazonElasticComputeCloudOperationsApi,
} from "./interface-type-amazon-elastic-compute-cloud-operations-api.js";

export type NetworkCardInfo = {
  /** The index of the network card. */
  networkCardIndex?: number;
  /** The network performance of the network card. */
  networkPerformance?: string;
  /** The maximum number of network interfaces for the network card. */
  maximumNetworkInterfaces?: number;
  /**
   * The number of additional network interfaces that can be attached to an instance when using
   * flexible Elastic Network Adapter (ENA) queues. This number is in addition to the base number
   * specified by maximumNetworkInterfaces.
   */
  additionalFlexibleNetworkInterfaces?: number;
  /** The baseline network performance of the network card, in Gbps. */
  baselineBandwidthInGbps?: number;
  /** The peak (burst) network performance of the network card, in Gbps. */
  peakBandwidthInGbps?: number;
  /** The default number of the ENA queues for each interface. */
  defaultEnaQueueCountPerInterface?: number;
  /** The maximum number of the ENA queues. */
  maximumEnaQueueCount?: number;
  /** The maximum number of the ENA queues for each interface. */
  maximumEnaQueueCountPerInterface?: number;
  /** The supported interface types for the network card. */
  interfaceTypes?: InterfaceTypeAmazonElasticComputeCloudOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkCardInfoSchema: Schema<NetworkCardInfo> = s.object<NetworkCardInfo>(
  {
    networkCardIndex: s.optional(s.int()),
    networkPerformance: s.optional(s.string()),
    maximumNetworkInterfaces: s.optional(s.int()),
    additionalFlexibleNetworkInterfaces: s.optional(s.int()),
    baselineBandwidthInGbps: s.optional(s.float64()),
    peakBandwidthInGbps: s.optional(s.float64()),
    defaultEnaQueueCountPerInterface: s.optional(s.int()),
    maximumEnaQueueCount: s.optional(s.int()),
    maximumEnaQueueCountPerInterface: s.optional(s.int()),
    interfaceTypes: s.optional(
      s.array(s.lazy(() => interfaceTypeAmazonElasticComputeCloudOperationsApiSchema)),
    ),
    _keysMap: {
      networkCardIndex: "NetworkCardIndex",
      networkPerformance: "NetworkPerformance",
      maximumNetworkInterfaces: "MaximumNetworkInterfaces",
      additionalFlexibleNetworkInterfaces: "AdditionalFlexibleNetworkInterfaces",
      baselineBandwidthInGbps: "BaselineBandwidthInGbps",
      peakBandwidthInGbps: "PeakBandwidthInGbps",
      defaultEnaQueueCountPerInterface: "DefaultEnaQueueCountPerInterface",
      maximumEnaQueueCount: "MaximumEnaQueueCount",
      maximumEnaQueueCountPerInterface: "MaximumEnaQueueCountPerInterface",
      interfaceTypes: "InterfaceTypes",
    },
  },
  { additionalProperties: s.json() },
);
