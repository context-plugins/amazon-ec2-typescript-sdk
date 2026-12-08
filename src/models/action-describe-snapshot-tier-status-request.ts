import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSnapshotTierStatusRequest = {
  /** @default "DescribeSnapshotTierStatus" */
  action?: "DescribeSnapshotTierStatus";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The filters. snapshot-id - The snapshot ID. volume-id - The ID of the volume the snapshot is
   * for. last-tiering-operation - The state of the last archive or restore action.
   * (archival-in-progress | archival-completed | archival-failed | permanent-restore-in-progress |
   * permanent-restore-completed | permanent-restore-failed | temporary-restore-in-progress |
   * temporary-restore-completed | temporary-restore-failed)
   */
  filters?: Filter[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSnapshotTierStatusRequestSchema: Schema<ActionDescribeSnapshotTierStatusRequest> =
  s.object<ActionDescribeSnapshotTierStatusRequest>(
    {
      action: s.defaulted(s.literal("DescribeSnapshotTierStatus"), "DescribeSnapshotTierStatus"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        dryRun: "DryRun",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
