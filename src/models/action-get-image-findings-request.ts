import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetImageFindingsRequest = {
  /** @default "GetImageFindings" */
  action?: "GetImageFindings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the AMI. */
  imageId: string;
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

export const actionGetImageFindingsRequestSchema: Schema<ActionGetImageFindingsRequest> =
  s.object<ActionGetImageFindingsRequest>(
    {
      action: s.defaulted(s.literal("GetImageFindings"), "GetImageFindings"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
