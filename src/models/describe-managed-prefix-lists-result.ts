import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedPrefixListSchema, type ManagedPrefixList } from "./managed-prefix-list.js";

export type DescribeManagedPrefixListsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the prefix lists. */
  prefixLists?: ManagedPrefixList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeManagedPrefixListsResultSchema: Schema<DescribeManagedPrefixListsResult> =
  s.object<DescribeManagedPrefixListsResult>(
    {
      nextToken: s.optional(s.string()),
      prefixLists: s.optional(s.array(s.lazy(() => managedPrefixListSchema))),
      _keysMap: {
        nextToken: "NextToken",
        prefixLists: "PrefixLists",
      },
    },
    { additionalProperties: s.json() },
  );
