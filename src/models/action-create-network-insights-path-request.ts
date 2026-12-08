import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathRequestFilterSchema, type PathRequestFilter } from "./path-request-filter.js";
import {
  protocolAmazonElasticComputeCloudNetworkInsightsPathApiSchema,
  type ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi,
} from "./protocol-amazon-elastic-compute-cloud-network-insights-path-api.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateNetworkInsightsPathRequest = {
  /** @default "CreateNetworkInsightsPath" */
  action?: "CreateNetworkInsightsPath";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IP address of the source. */
  sourceIp?: string;
  /** The IP address of the destination. */
  destinationIp?: string;
  /**
   * The ID or ARN of the source. If the resource is in another account, you must specify an ARN.
   */
  source: string;
  /**
   * The ID or ARN of the destination. If the resource is in another account, you must specify an
   * ARN.
   */
  destination?: string;
  /** The protocol. */
  protocol: ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi;
  /** The destination port. */
  destinationPort?: number;
  /** The tags to add to the path. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken: string;
  filterAtSource?: PathRequestFilter;
  filterAtDestination?: PathRequestFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateNetworkInsightsPathRequestSchema: Schema<ActionCreateNetworkInsightsPathRequest> =
  s.object<ActionCreateNetworkInsightsPathRequest>(
    {
      action: s.defaulted(s.literal("CreateNetworkInsightsPath"), "CreateNetworkInsightsPath"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      sourceIp: s.optional(s.string()),
      destinationIp: s.optional(s.string()),
      source: s.string(),
      destination: s.optional(s.string()),
      protocol: protocolAmazonElasticComputeCloudNetworkInsightsPathApiSchema,
      destinationPort: s.optional(s.int()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      clientToken: s.string(),
      filterAtSource: s.optional(s.lazy(() => pathRequestFilterSchema)),
      filterAtDestination: s.optional(s.lazy(() => pathRequestFilterSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceIp: "SourceIp",
        destinationIp: "DestinationIp",
        source: "Source",
        destination: "Destination",
        protocol: "Protocol",
        destinationPort: "DestinationPort",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        filterAtSource: "FilterAtSource",
        filterAtDestination: "FilterAtDestination",
      },
    },
    { additionalProperties: s.json() },
  );
