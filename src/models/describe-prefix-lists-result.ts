import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefixListSchema, type PrefixList } from "./prefix-list.js";

export type DescribePrefixListsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** All available prefix lists. */
  prefixLists?: PrefixList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePrefixListsResultSchema: Schema<DescribePrefixListsResult> =
  s.object<DescribePrefixListsResult>(
    {
      nextToken: s.optional(s.string()),
      prefixLists: s.optional(s.array(s.lazy(() => prefixListSchema))),
      _keysMap: {
        nextToken: "NextToken",
        prefixLists: "PrefixLists",
      },
    },
    { additionalProperties: s.json() },
  );
