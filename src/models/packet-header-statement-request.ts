import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApiSchema,
  type ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi,
} from "./protocol-amazon-elastic-compute-cloud-network-insights-access-scope-api.js";

export type PacketHeaderStatementRequest = {
  /** The source addresses. */
  sourceAddresses?: string[];
  /** The destination addresses. */
  destinationAddresses?: string[];
  /** The source ports. */
  sourcePorts?: string[];
  /** The destination ports. */
  destinationPorts?: string[];
  /** The source prefix lists. */
  sourcePrefixLists?: string[];
  /** The destination prefix lists. */
  destinationPrefixLists?: string[];
  /** The protocols. */
  protocols?: ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packetHeaderStatementRequestSchema: Schema<PacketHeaderStatementRequest> =
  s.object<PacketHeaderStatementRequest>(
    {
      sourceAddresses: s.optional(s.array(s.string())),
      destinationAddresses: s.optional(s.array(s.string())),
      sourcePorts: s.optional(s.array(s.string())),
      destinationPorts: s.optional(s.array(s.string())),
      sourcePrefixLists: s.optional(s.array(s.string())),
      destinationPrefixLists: s.optional(s.array(s.string())),
      protocols: s.optional(
        s.array(s.lazy(() => protocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApiSchema)),
      ),
      _keysMap: {
        sourceAddresses: "SourceAddresses",
        destinationAddresses: "DestinationAddresses",
        sourcePorts: "SourcePorts",
        destinationPorts: "DestinationPorts",
        sourcePrefixLists: "SourcePrefixLists",
        destinationPrefixLists: "DestinationPrefixLists",
        protocols: "Protocols",
      },
    },
    { additionalProperties: s.json() },
  );
