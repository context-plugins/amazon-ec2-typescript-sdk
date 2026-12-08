import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeImagesRequest = {
  /** @default "DescribeImages" */
  action?: "DescribeImages";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Scopes the images by users with explicit launch permissions. Specify an Amazon Web Services
   * account ID, self (the sender of the request), or all (public AMIs). If you specify an Amazon
   * Web Services account ID that is not your own, only AMIs shared with that specific Amazon Web
   * Services account ID are returned. However, AMIs that are shared with the account’s organization
   * or organizational unit (OU) are not returned. If you specify self or your own Amazon Web
   * Services account ID, AMIs shared with your account are returned. In addition, AMIs that are
   * shared with the organization or OU of which y
   */
  executableUsers?: string[];
  /** The image IDs. Default: Describes all images available to you. */
  imageIds?: string[];
  /**
   * Scopes the results to images with the specified owners. You can specify a combination of Amazon
   * Web Services account IDs, self, amazon, aws-backup-vault, and aws-marketplace. If you omit this
   * parameter, the results include all images for which you have launch permissions, regardless of
   * ownership.
   */
  owners?: string[];
  /**
   * Specifies whether to include deprecated AMIs. Default: No deprecated AMIs are included in the
   * response. If you are the AMI owner, all deprecated AMIs appear in the response regardless of
   * what you specify for this parameter.
   */
  includeDeprecated?: boolean;
  /**
   * Specifies whether to include disabled AMIs. Default: No disabled AMIs are included in the
   * response.
   */
  includeDisabled?: boolean;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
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
   * The filters. architecture - The image architecture (i386 | x86_64 | arm64 | x86_64_mac |
   * arm64_mac). block-device-mapping.delete-on-termination - A Boolean value that indicates whether
   * the Amazon EBS volume is deleted on instance termination. block-device-mapping.device-name -
   * The device name specified in the block device mapping (for example, /dev/sdh or xvdh).
   * block-device-mapping.snapshot-id - The ID of the snapshot used for the Amazon EBS volume.
   * block-device-mapping.volume-size - The volume size of the Amazon EBS volume, in GiB.
   * block-device-mapping.volume-type - The volume type of the Am
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeImagesRequestSchema: Schema<ActionDescribeImagesRequest> =
  s.object<ActionDescribeImagesRequest>(
    {
      action: s.defaulted(s.literal("DescribeImages"), "DescribeImages"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      executableUsers: s.optional(s.array(s.string())),
      imageIds: s.optional(s.array(s.string())),
      owners: s.optional(s.array(s.string())),
      includeDeprecated: s.optional(s.boolean()),
      includeDisabled: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        executableUsers: "ExecutableUsers",
        imageIds: "ImageIds",
        owners: "Owners",
        includeDeprecated: "IncludeDeprecated",
        includeDisabled: "IncludeDisabled",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
