import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSnapshotsRequest = {
  /** @default "DescribeSnapshots" */
  action?: "DescribeSnapshots";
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
   * Scopes the results to snapshots with the specified owners. You can specify a combination of
   * Amazon Web Services account IDs, self, and amazon.
   */
  ownerIds?: string[];
  /** The IDs of the Amazon Web Services accounts that can create volumes from the snapshot. */
  restorableByUserIds?: string[];
  /**
   * The snapshot IDs. Default: Describes the snapshots for which you have create volume
   * permissions.
   */
  snapshotIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. description - A description of the snapshot. encrypted - Indicates whether the
   * snapshot is encrypted (true | false) owner-alias - The owner alias, from an Amazon-maintained
   * list (amazon). This is not the user-configured Amazon Web Services account alias set using the
   * IAM console. We recommend that you use the related parameter instead of this filter. owner-id -
   * The Amazon Web Services account ID of the owner. We recommend that you use the related
   * parameter instead of this filter. progress - The progress of the snapshot, as a percentage (for
   * example, 80%). snapshot-id - The snapsho
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSnapshotsRequestSchema: Schema<ActionDescribeSnapshotsRequest> =
  s.object<ActionDescribeSnapshotsRequest>(
    {
      action: s.defaulted(s.literal("DescribeSnapshots"), "DescribeSnapshots"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      ownerIds: s.optional(s.array(s.string())),
      restorableByUserIds: s.optional(s.array(s.string())),
      snapshotIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        ownerIds: "OwnerIds",
        restorableByUserIds: "RestorableByUserIds",
        snapshotIds: "SnapshotIds",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
