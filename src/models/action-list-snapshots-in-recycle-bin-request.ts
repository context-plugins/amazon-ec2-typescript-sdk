import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListSnapshotsInRecycleBinRequest = {
  /** @default "ListSnapshotsInRecycleBin" */
  action?: "ListSnapshotsInRecycleBin";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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
   * The IDs of the snapshots to list. Omit this parameter to list all of the snapshots that are in
   * the Recycle Bin.
   */
  snapshotIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListSnapshotsInRecycleBinRequestSchema: Schema<ActionListSnapshotsInRecycleBinRequest> =
  s.object<ActionListSnapshotsInRecycleBinRequest>(
    {
      action: s.defaulted(s.literal("ListSnapshotsInRecycleBin"), "ListSnapshotsInRecycleBin"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      snapshotIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        snapshotIds: "SnapshotIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
