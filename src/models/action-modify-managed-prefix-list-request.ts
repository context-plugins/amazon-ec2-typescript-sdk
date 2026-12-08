import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addPrefixListEntrySchema, type AddPrefixListEntry } from "./add-prefix-list-entry.js";
import { removePrefixListEntrySchema, type RemovePrefixListEntry } from "./remove-prefix-list-entry.js";

export type ActionModifyManagedPrefixListRequest = {
  /** @default "ModifyManagedPrefixList" */
  action?: "ModifyManagedPrefixList";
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
  /** The current version of the prefix list. */
  currentVersion?: number;
  /** A name for the prefix list. */
  prefixListName?: string;
  /** One or more entries to add to the prefix list. */
  addEntries?: AddPrefixListEntry[];
  /** One or more entries to remove from the prefix list. */
  removeEntries?: RemovePrefixListEntry[];
  /**
   * The maximum number of entries for the prefix list. You cannot modify the entries of a prefix
   * list and modify the size of a prefix list at the same time. If any of the resources that
   * reference the prefix list cannot support the new maximum size, the modify operation fails.
   * Check the state message for the IDs of the first ten resources that do not support the new
   * maximum size.
   */
  maxEntries?: number;
  /**
   * Indicates whether synchronization with an IPAM prefix list resolver should be enabled for this
   * managed prefix list. When enabled, the prefix list CIDRs are automatically updated based on the
   * associated resolver's CIDR selection rules.
   */
  ipamPrefixListResolverSyncEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyManagedPrefixListRequestSchema: Schema<ActionModifyManagedPrefixListRequest> =
  s.object<ActionModifyManagedPrefixListRequest>(
    {
      action: s.defaulted(s.literal("ModifyManagedPrefixList"), "ModifyManagedPrefixList"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      prefixListId: s.string(),
      currentVersion: s.optional(s.int()),
      prefixListName: s.optional(s.string()),
      addEntries: s.optional(s.array(s.lazy(() => addPrefixListEntrySchema))),
      removeEntries: s.optional(s.array(s.lazy(() => removePrefixListEntrySchema))),
      maxEntries: s.optional(s.int()),
      ipamPrefixListResolverSyncEnabled: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        prefixListId: "PrefixListId",
        currentVersion: "CurrentVersion",
        prefixListName: "PrefixListName",
        addEntries: "AddEntries",
        removeEntries: "RemoveEntries",
        maxEntries: "MaxEntries",
        ipamPrefixListResolverSyncEnabled: "IpamPrefixListResolverSyncEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
