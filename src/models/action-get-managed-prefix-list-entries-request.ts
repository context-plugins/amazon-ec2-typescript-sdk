import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetManagedPrefixListEntriesRequest = {
  /** @default "GetManagedPrefixListEntries" */
  action?: "GetManagedPrefixListEntries";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the prefix list. */
  prefixListId: string;
  /**
   * The version of the prefix list for which to return the entries. The default is the current
   * version.
   */
  targetVersion?: number;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetManagedPrefixListEntriesRequestSchema: Schema<ActionGetManagedPrefixListEntriesRequest> =
  s.object<ActionGetManagedPrefixListEntriesRequest>(
    {
      action: s.defaulted(s.literal("GetManagedPrefixListEntries"), "GetManagedPrefixListEntries"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      prefixListId: s.string(),
      targetVersion: s.optional(s.int()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        prefixListId: "PrefixListId",
        targetVersion: "TargetVersion",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
