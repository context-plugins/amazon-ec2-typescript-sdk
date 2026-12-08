import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathFilterSchema, type PathFilter } from "./path-filter.js";
import {
  protocolAmazonElasticComputeCloudNetworkInsightsPathApiSchema,
  type ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi,
} from "./protocol-amazon-elastic-compute-cloud-network-insights-path-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkInsightsPath = {
  /** The ID of the path. */
  networkInsightsPathId?: string;
  /** The Amazon Resource Name (ARN) of the path. */
  networkInsightsPathArn?: string;
  /** The time stamp when the path was created. */
  createdDate?: Date;
  /** The ID of the source. */
  source?: string;
  /** The ID of the destination. */
  destination?: string;
  /** The Amazon Resource Name (ARN) of the source. */
  sourceArn?: string;
  /** The Amazon Resource Name (ARN) of the destination. */
  destinationArn?: string;
  /** The IP address of the source. */
  sourceIp?: string;
  /** The IP address of the destination. */
  destinationIp?: string;
  /** The protocol. */
  protocol?: ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi;
  /** The destination port. */
  destinationPort?: number;
  /** The tags associated with the path. */
  tags?: Tag[];
  filterAtSource?: PathFilter;
  filterAtDestination?: PathFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInsightsPathSchema: Schema<NetworkInsightsPath> = s.object<NetworkInsightsPath>(
  {
    networkInsightsPathId: s.optional(s.string()),
    networkInsightsPathArn: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
    sourceArn: s.optional(s.string()),
    destinationArn: s.optional(s.string()),
    sourceIp: s.optional(s.string()),
    destinationIp: s.optional(s.string()),
    protocol: s.optional(s.lazy(() => protocolAmazonElasticComputeCloudNetworkInsightsPathApiSchema)),
    destinationPort: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    filterAtSource: s.optional(s.lazy(() => pathFilterSchema)),
    filterAtDestination: s.optional(s.lazy(() => pathFilterSchema)),
    _keysMap: {
      networkInsightsPathId: "NetworkInsightsPathId",
      networkInsightsPathArn: "NetworkInsightsPathArn",
      createdDate: "CreatedDate",
      source: "Source",
      destination: "Destination",
      sourceArn: "SourceArn",
      destinationArn: "DestinationArn",
      sourceIp: "SourceIp",
      destinationIp: "DestinationIp",
      protocol: "Protocol",
      destinationPort: "DestinationPort",
      tags: "Tags",
      filterAtSource: "FilterAtSource",
      filterAtDestination: "FilterAtDestination",
    },
  },
  { additionalProperties: s.json() },
);
