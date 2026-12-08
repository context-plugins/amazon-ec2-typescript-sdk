import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcClassicLinkRequest = {
  /** @default "DescribeVpcClassicLink" */
  action?: "DescribeVpcClassicLink";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The VPCs for which you want to describe the ClassicLink status. */
  vpcIds?: string[];
  /**
   * The filters. is-classic-link-enabled - Whether the VPC is enabled for ClassicLink (true |
   * false). tag - The key/value combination of a tag assigned to the resource. Use the tag key in
   * the filter name and the tag value as the filter value. For example, to find all resources that
   * have a tag with the key Owner and the value TeamA, specify tag:Owner for the filter name and
   * TeamA for the filter value. tag-key - The key of a tag assigned to the resource. Use this
   * filter to find all resources assigned a tag with a specific key, regardless of the tag value.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcClassicLinkRequestSchema: Schema<ActionDescribeVpcClassicLinkRequest> =
  s.object<ActionDescribeVpcClassicLinkRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcClassicLink"), "DescribeVpcClassicLink"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcIds: "VpcIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
