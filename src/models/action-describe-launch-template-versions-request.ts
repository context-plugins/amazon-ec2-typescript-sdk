import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeLaunchTemplateVersionsRequest = {
  /** @default "DescribeLaunchTemplateVersions" */
  action?: "DescribeLaunchTemplateVersions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The ID of the launch template. To describe one or more versions of a specified launch template,
   * you must specify either the launch template ID or the launch template name, but not both. To
   * describe all the latest or default launch template versions in your account, you must omit this
   * parameter.
   */
  launchTemplateId?: string;
  /**
   * The name of the launch template. To describe one or more versions of a specified launch
   * template, you must specify either the launch template name or the launch template ID, but not
   * both. To describe all the latest or default launch template versions in your account, you must
   * omit this parameter.
   */
  launchTemplateName?: string;
  /**
   * One or more versions of the launch template. Valid values depend on whether you are describing
   * a specified launch template (by ID or name) or all launch templates in your account. To
   * describe one or more versions of a specified launch template, valid values are $Latest,
   * $Default, and numbers. To describe all launch templates in your account that are defined as the
   * latest version, the valid value is $Latest. To describe all launch templates in your account
   * that are defined as the default version, the valid value is $Default. You can specify $Latest
   * and $Default in the same request. You cannot s
   */
  versions?: string[];
  /** The version number after which to describe launch template versions. */
  minVersion?: string;
  /** The version number up to which to describe launch template versions. */
  maxVersion?: string;
  /** The token to request the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value. This value can be between 1 and 200.
   */
  maxResults?: number;
  /**
   * One or more filters. create-time - The time the launch template version was created.
   * ebs-optimized - A boolean that indicates whether the instance is optimized for Amazon EBS I/O.
   * http-endpoint - Indicates whether the HTTP metadata endpoint on your instances is enabled
   * (enabled | disabled). http-protocol-ipv4 - Indicates whether the IPv4 endpoint for the instance
   * metadata service is enabled (enabled | disabled). host-resource-group-arn - The ARN of the host
   * resource group in which to launch the instances. http-tokens - The state of token usage for
   * your instance metadata requests (optional | re
   */
  filters?: Filter[];
  /**
   * If true, and if a Systems Manager parameter is specified for ImageId, the AMI ID is displayed
   * in the response for imageId. If false, and if a Systems Manager parameter is specified for
   * ImageId, the parameter is displayed in the response for imageId. For more information, see Use
   * a Systems Manager parameter instead of an AMI ID in the Amazon EC2 User Guide. Default: false
   */
  resolveAlias?: boolean;
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLaunchTemplateVersionsRequestSchema: Schema<ActionDescribeLaunchTemplateVersionsRequest> =
  s.object<ActionDescribeLaunchTemplateVersionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeLaunchTemplateVersions"), "DescribeLaunchTemplateVersions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      versions: s.optional(s.array(s.string())),
      minVersion: s.optional(s.string()),
      maxVersion: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      resolveAlias: s.optional(s.boolean()),
      includeManagedResources: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        versions: "Versions",
        minVersion: "MinVersion",
        maxVersion: "MaxVersion",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        resolveAlias: "ResolveAlias",
        includeManagedResources: "IncludeManagedResources",
      },
    },
    { additionalProperties: s.json() },
  );
