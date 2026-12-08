import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefixListEntrySchema, type PrefixListEntry } from "./prefix-list-entry.js";

export type GetManagedPrefixListEntriesResult = {
  /** Information about the prefix list entries. */
  entries?: PrefixListEntry[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getManagedPrefixListEntriesResultSchema: Schema<GetManagedPrefixListEntriesResult> =
  s.object<GetManagedPrefixListEntriesResult>(
    {
      entries: s.optional(s.array(s.lazy(() => prefixListEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        entries: "Entries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
