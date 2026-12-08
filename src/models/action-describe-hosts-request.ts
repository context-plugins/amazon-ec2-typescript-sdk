import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeHostsRequest = {
  /** @default "DescribeHosts" */
  action?: "DescribeHosts";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Dedicated Hosts. The IDs are used for targeted instance launches. */
  hostIds?: string[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the returned nextToken value. This value can be
   * between 5 and 500. If maxResults is given a larger value than 500, you receive an error. You
   * cannot specify this parameter and the host IDs parameter in the same request.
   */
  maxResults?: number;
  /**
   * The filters. auto-placement - Whether auto-placement is enabled or disabled (on | off).
   * availability-zone - The Availability Zone of the host. client-token - The idempotency token
   * that you provided when you allocated the host. host-reservation-id - The ID of the reservation
   * assigned to this host. instance-type - The instance type size that the Dedicated Host is
   * configured to support. state - The allocation state of the Dedicated Host (available |
   * under-assessment | permanent-failure | released | released-permanent-failure). tag-key - The
   * key of a tag assigned to the resource. Use this filter t
   */
  filter?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeHostsRequestSchema: Schema<ActionDescribeHostsRequest> =
  s.object<ActionDescribeHostsRequest>(
    {
      action: s.defaulted(s.literal("DescribeHosts"), "DescribeHosts"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      hostIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filter: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        hostIds: "HostIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filter: "Filter",
      },
    },
    { additionalProperties: s.json() },
  );
