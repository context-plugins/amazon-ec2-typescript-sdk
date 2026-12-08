import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bandwidthWeightingAmazonElasticComputeCloudOperationsApiSchema,
  type BandwidthWeightingAmazonElasticComputeCloudOperationsApi,
} from "./bandwidth-weighting-amazon-elastic-compute-cloud-operations-api.js";
import {
  defaultConnectionTrackingConfigurationSchema,
  type DefaultConnectionTrackingConfiguration,
} from "./default-connection-tracking-configuration.js";
import { efaInfoSchema, type EfaInfo } from "./efa-info.js";
import { enaSupportSchema, type EnaSupport } from "./ena-support.js";
import {
  flexibleEnaQueuesSupportSchema,
  type FlexibleEnaQueuesSupport,
} from "./flexible-ena-queues-support.js";
import { networkCardInfoSchema, type NetworkCardInfo } from "./network-card-info.js";

export type NetworkInfo = {
  /** The network performance. */
  networkPerformance?: string;
  /** The maximum number of network interfaces for the instance type. */
  maximumNetworkInterfaces?: number;
  /** The maximum number of physical network cards that can be allocated to the instance. */
  maximumNetworkCards?: number;
  /** The index of the default network card, starting at 0. */
  defaultNetworkCardIndex?: number;
  /** Describes the network cards for the instance type. */
  networkCards?: NetworkCardInfo[];
  /** The maximum number of IPv4 addresses per network interface. */
  ipv4AddressesPerInterface?: number;
  /** The maximum number of IPv6 addresses per network interface. */
  ipv6AddressesPerInterface?: number;
  /** Indicates whether IPv6 is supported. */
  ipv6Supported?: boolean;
  /** Indicates whether Elastic Network Adapter (ENA) is supported. */
  enaSupport?: EnaSupport;
  /** Indicates whether Elastic Fabric Adapter (EFA) is supported. */
  efaSupported?: boolean;
  efaInfo?: EfaInfo;
  /**
   * Indicates whether the instance type automatically encrypts in-transit traffic between
   * instances.
   */
  encryptionInTransitSupported?: boolean;
  /**
   * Indicates whether the instance type supports ENA Express. ENA Express uses Amazon Web Services
   * Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream
   * and minimize tail latency of network traffic between EC2 instances.
   */
  enaSrdSupported?: boolean;
  /**
   * A list of valid settings for configurable bandwidth weighting for the instance type, if
   * supported.
   */
  bandwidthWeightings?: BandwidthWeightingAmazonElasticComputeCloudOperationsApi[];
  /** Indicates whether changing the number of ENA queues is supported. */
  flexibleEnaQueuesSupport?: FlexibleEnaQueuesSupport;
  connectionTrackingConfiguration?: DefaultConnectionTrackingConfiguration;
  /** Indicates whether secondary interface attachments from secondary network are supported. */
  secondaryNetworkSupported?: boolean;
  /** The maximum number of secondary interfaces for the instance type. */
  maximumSecondaryNetworkInterfaces?: number;
  /** The maximum number of IPv4 addresses per secondary interface. */
  ipv4AddressesPerSecondaryInterface?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInfoSchema: Schema<NetworkInfo> = s.object<NetworkInfo>(
  {
    networkPerformance: s.optional(s.string()),
    maximumNetworkInterfaces: s.optional(s.int()),
    maximumNetworkCards: s.optional(s.int()),
    defaultNetworkCardIndex: s.optional(s.int()),
    networkCards: s.optional(s.array(s.lazy(() => networkCardInfoSchema))),
    ipv4AddressesPerInterface: s.optional(s.int()),
    ipv6AddressesPerInterface: s.optional(s.int()),
    ipv6Supported: s.optional(s.boolean()),
    enaSupport: s.optional(s.lazy(() => enaSupportSchema)),
    efaSupported: s.optional(s.boolean()),
    efaInfo: s.optional(s.lazy(() => efaInfoSchema)),
    encryptionInTransitSupported: s.optional(s.boolean()),
    enaSrdSupported: s.optional(s.boolean()),
    bandwidthWeightings: s.optional(
      s.array(s.lazy(() => bandwidthWeightingAmazonElasticComputeCloudOperationsApiSchema)),
    ),
    flexibleEnaQueuesSupport: s.optional(s.lazy(() => flexibleEnaQueuesSupportSchema)),
    connectionTrackingConfiguration: s.optional(s.lazy(() => defaultConnectionTrackingConfigurationSchema)),
    secondaryNetworkSupported: s.optional(s.boolean()),
    maximumSecondaryNetworkInterfaces: s.optional(s.int()),
    ipv4AddressesPerSecondaryInterface: s.optional(s.int()),
    _keysMap: {
      networkPerformance: "NetworkPerformance",
      maximumNetworkInterfaces: "MaximumNetworkInterfaces",
      maximumNetworkCards: "MaximumNetworkCards",
      defaultNetworkCardIndex: "DefaultNetworkCardIndex",
      networkCards: "NetworkCards",
      ipv4AddressesPerInterface: "Ipv4AddressesPerInterface",
      ipv6AddressesPerInterface: "Ipv6AddressesPerInterface",
      ipv6Supported: "Ipv6Supported",
      enaSupport: "EnaSupport",
      efaSupported: "EfaSupported",
      efaInfo: "EfaInfo",
      encryptionInTransitSupported: "EncryptionInTransitSupported",
      enaSrdSupported: "EnaSrdSupported",
      bandwidthWeightings: "BandwidthWeightings",
      flexibleEnaQueuesSupport: "FlexibleEnaQueuesSupport",
      connectionTrackingConfiguration: "ConnectionTrackingConfiguration",
      secondaryNetworkSupported: "SecondaryNetworkSupported",
      maximumSecondaryNetworkInterfaces: "MaximumSecondaryNetworkInterfaces",
      ipv4AddressesPerSecondaryInterface: "Ipv4AddressesPerSecondaryInterface",
    },
  },
  { additionalProperties: s.json() },
);
