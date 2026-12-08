import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeMacHostsRequest = {
  /**
   * The filters. availability-zone - The Availability Zone of the EC2 Mac Dedicated Host.
   * instance-type - The instance type size that the EC2 Mac Dedicated Host is configured to
   * support.
   */
  filters?: Filter[];
  /** The IDs of the EC2 Mac Dedicated Hosts. */
  hostIds?: string[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the returned nextToken value. This value can be
   * between 5 and 500. If maxResults is given a larger value than 500, you receive an error.
   */
  maxResults?: number;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMacHostsRequestSchema: Schema<DescribeMacHostsRequest> =
  s.object<DescribeMacHostsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      hostIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        hostIds: "HostIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
