import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRestoreManagedPrefixListVersionRequest = {
  /** @default "RestoreManagedPrefixListVersion" */
  action?: "RestoreManagedPrefixListVersion";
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
  /** The version to restore. */
  previousVersion: number;
  /** The current version number for the prefix list. */
  currentVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRestoreManagedPrefixListVersionRequestSchema: Schema<ActionRestoreManagedPrefixListVersionRequest> =
  s.object<ActionRestoreManagedPrefixListVersionRequest>(
    {
      action: s.defaulted(s.literal("RestoreManagedPrefixListVersion"), "RestoreManagedPrefixListVersion"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      prefixListId: s.string(),
      previousVersion: s.int(),
      currentVersion: s.int(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        prefixListId: "PrefixListId",
        previousVersion: "PreviousVersion",
        currentVersion: "CurrentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
