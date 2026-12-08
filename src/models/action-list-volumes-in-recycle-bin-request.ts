import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListVolumesInRecycleBinRequest = {
  /** @default "ListVolumesInRecycleBin" */
  action?: "ListVolumesInRecycleBin";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IDs of the volumes to list. Omit this parameter to list all of the volumes that are in the
   * Recycle Bin.
   */
  volumeIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   * Valid range: 5 - 500
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListVolumesInRecycleBinRequestSchema: Schema<ActionListVolumesInRecycleBinRequest> =
  s.object<ActionListVolumesInRecycleBinRequest>(
    {
      action: s.defaulted(s.literal("ListVolumesInRecycleBin"), "ListVolumesInRecycleBin"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      volumeIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        volumeIds: "VolumeIds",
        dryRun: "DryRun",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
