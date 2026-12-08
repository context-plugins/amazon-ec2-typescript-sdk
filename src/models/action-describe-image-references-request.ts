import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeRequestSchema, type ResourceTypeRequest } from "./resource-type-request.js";

export type ActionDescribeImageReferencesRequest = {
  /** @default "DescribeImageReferences" */
  action?: "DescribeImageReferences";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the images to check for resource references. */
  imageIds: string[];
  /**
   * Specifies whether to check all supported Amazon Web Services resource types for image
   * references. When specified, default values are applied for ResourceTypeOptions. For the default
   * values, see How AMI reference checks work in the Amazon EC2 User Guide. If you also specify
   * ResourceTypes with ResourceTypeOptions, your specified values override the default values.
   * Supported resource types: ec2:Instance | ec2:LaunchTemplate | ssm:Parameter |
   * imagebuilder:ImageRecipe | imagebuilder:ContainerRecipe Either IncludeAllResourceTypes or
   * ResourceTypes must be specified.
   */
  includeAllResourceTypes?: boolean;
  /**
   * The Amazon Web Services resource types to check for image references. Either
   * IncludeAllResourceTypes or ResourceTypes must be specified.
   */
  resourceTypes?: ResourceTypeRequest[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeImageReferencesRequestSchema: Schema<ActionDescribeImageReferencesRequest> =
  s.object<ActionDescribeImageReferencesRequest>(
    {
      action: s.defaulted(s.literal("DescribeImageReferences"), "DescribeImageReferences"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageIds: s.array(s.string()),
      includeAllResourceTypes: s.optional(s.boolean()),
      resourceTypes: s.optional(s.array(s.lazy(() => resourceTypeRequestSchema))),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageIds: "ImageIds",
        includeAllResourceTypes: "IncludeAllResourceTypes",
        resourceTypes: "ResourceTypes",
        nextToken: "NextToken",
        dryRun: "DryRun",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
