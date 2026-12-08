import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSecondaryInterfacesRequest = {
  /** @default "DescribeSecondaryInterfaces" */
  action?: "DescribeSecondaryInterfaces";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. attachment.attachment-id - The ID of the secondary interface attachment.
   * attachment.instance-id - The ID of the instance to which the secondary interface is attached.
   * attachment.instance-owner-id - The ID of the Amazon Web Services account that owns the instance
   * to which the secondary interface is attached. attachment.status - The attachment status
   * (attaching | attached | detaching | detached). private-ipv4-addresses.private-ip-address - The
   * private IPv4 address associated with the secondary interface. owner-id - The ID of the Amazon
   * Web Services account that owns the secondary in
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The IDs of the secondary interfaces. */
  secondaryInterfaceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSecondaryInterfacesRequestSchema: Schema<ActionDescribeSecondaryInterfacesRequest> =
  s.object<ActionDescribeSecondaryInterfacesRequest>(
    {
      action: s.defaulted(s.literal("DescribeSecondaryInterfaces"), "DescribeSecondaryInterfaces"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      secondaryInterfaceIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        secondaryInterfaceIds: "SecondaryInterfaceIds",
      },
    },
    { additionalProperties: s.json() },
  );
