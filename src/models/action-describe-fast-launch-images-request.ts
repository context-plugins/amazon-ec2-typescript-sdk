import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeFastLaunchImagesRequest = {
  /** @default "DescribeFastLaunchImages" */
  action?: "DescribeFastLaunchImages";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** Specify one or more Windows AMI image IDs for the request. */
  imageIds?: string[];
  /**
   * Use the following filters to streamline results. resource-type - The resource type for
   * pre-provisioning. owner-id - The owner ID for the pre-provisioning resource. state - The
   * current state of fast launching for the Windows AMI.
   */
  filters?: Filter[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeFastLaunchImagesRequestSchema: Schema<ActionDescribeFastLaunchImagesRequest> =
  s.object<ActionDescribeFastLaunchImagesRequest>(
    {
      action: s.defaulted(s.literal("DescribeFastLaunchImages"), "DescribeFastLaunchImages"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageIds: "ImageIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
