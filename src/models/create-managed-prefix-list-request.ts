import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addPrefixListEntrySchema, type AddPrefixListEntry } from "./add-prefix-list-entry.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateManagedPrefixListRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A name for the prefix list. Constraints: Up to 255 characters in length. The name cannot start
   * with com.amazonaws.
   */
  prefixListName: string;
  /** One or more entries for the prefix list. */
  entries?: AddPrefixListEntry[];
  /** The maximum number of entries for the prefix list. */
  maxEntries: number;
  /** The tags to apply to the prefix list during creation. */
  tagSpecifications?: TagSpecification[];
  /** The IP address type. Valid Values: IPv4 | IPv6 */
  addressFamily: string;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. For
   * more information, see Ensuring idempotency. Constraints: Up to 255 UTF-8 characters in length.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createManagedPrefixListRequestSchema: Schema<CreateManagedPrefixListRequest> =
  s.object<CreateManagedPrefixListRequest>(
    {
      dryRun: s.optional(s.boolean()),
      prefixListName: s.string(),
      entries: s.optional(s.array(s.lazy(() => addPrefixListEntrySchema))),
      maxEntries: s.int(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      addressFamily: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        prefixListName: "PrefixListName",
        entries: "Entries",
        maxEntries: "MaxEntries",
        tagSpecifications: "TagSpecifications",
        addressFamily: "AddressFamily",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
