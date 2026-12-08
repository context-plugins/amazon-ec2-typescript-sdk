import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteManagedPrefixListRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the prefix list. */
  prefixListId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteManagedPrefixListRequestSchema: Schema<DeleteManagedPrefixListRequest> =
  s.object<DeleteManagedPrefixListRequest>(
    {
      dryRun: s.optional(s.boolean()),
      prefixListId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        prefixListId: "PrefixListId",
      },
    },
    { additionalProperties: s.json() },
  );
