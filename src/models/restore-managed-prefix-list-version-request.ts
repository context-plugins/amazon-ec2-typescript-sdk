import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreManagedPrefixListVersionRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the prefix list. */
  prefixListId: string;
  /** The version to restore. */
  previousVersion: number;
  /** The current version number for the prefix list. */
  currentVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreManagedPrefixListVersionRequestSchema: Schema<RestoreManagedPrefixListVersionRequest> =
  s.object<RestoreManagedPrefixListVersionRequest>(
    {
      dryRun: s.optional(s.boolean()),
      prefixListId: s.string(),
      previousVersion: s.int(),
      currentVersion: s.int(),
      _keysMap: {
        dryRun: "DryRun",
        prefixListId: "PrefixListId",
        previousVersion: "PreviousVersion",
        currentVersion: "CurrentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
