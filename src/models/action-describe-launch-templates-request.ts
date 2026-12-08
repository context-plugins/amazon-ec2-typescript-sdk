import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeLaunchTemplatesRequest = {
  /** @default "DescribeLaunchTemplates" */
  action?: "DescribeLaunchTemplates";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** One or more launch template IDs. */
  launchTemplateIds?: string[];
  /** One or more launch template names. */
  launchTemplateNames?: string[];
  /**
   * One or more filters. create-time - The time the launch template was created.
   * launch-template-name - The name of the launch template. tag: - The key/value combination of a
   * tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   * filter value. For example, to find all resources that have a tag with the key Owner and the
   * value TeamA, specify tag:Owner for the filter name and TeamA for the filter value. tag-key -
   * The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag
   * with a specific key, regardless of the tag value.
   */
  filters?: Filter[];
  /** The token to request the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value. This value can be between 1 and 200.
   */
  maxResults?: number;
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLaunchTemplatesRequestSchema: Schema<ActionDescribeLaunchTemplatesRequest> =
  s.object<ActionDescribeLaunchTemplatesRequest>(
    {
      action: s.defaulted(s.literal("DescribeLaunchTemplates"), "DescribeLaunchTemplates"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      launchTemplateIds: s.optional(s.array(s.string())),
      launchTemplateNames: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      includeManagedResources: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        launchTemplateIds: "LaunchTemplateIds",
        launchTemplateNames: "LaunchTemplateNames",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        includeManagedResources: "IncludeManagedResources",
      },
    },
    { additionalProperties: s.json() },
  );
