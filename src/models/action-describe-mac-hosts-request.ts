import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeMacHostsRequest = {
  /** @default "DescribeMacHosts" */
  action?: "DescribeMacHosts";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDescribeMacHostsRequestSchema: Schema<ActionDescribeMacHostsRequest> =
  s.object<ActionDescribeMacHostsRequest>(
    {
      action: s.defaulted(s.literal("DescribeMacHosts"), "DescribeMacHosts"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      hostIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        hostIds: "HostIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
