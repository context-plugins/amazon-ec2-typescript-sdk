import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type GetTransitGatewayMulticastDomainAssociationsRequest = {
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId: string;
  /**
   * One or more filters. The possible values are: resource-id - The ID of the resource.
   * resource-type - The type of resource. The valid value is: vpc. state - The state of the subnet
   * association. Valid values are associated | associating | disassociated | disassociating.
   * subnet-id - The ID of the subnet. transit-gateway-attachment-id - The id of the transit gateway
   * attachment.
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayMulticastDomainAssociationsRequestSchema: Schema<GetTransitGatewayMulticastDomainAssociationsRequest> =
  s.object<GetTransitGatewayMulticastDomainAssociationsRequest>(
    {
      transitGatewayMulticastDomainId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
