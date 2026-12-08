import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrefixList = {
  /** The IP address range of the Amazon Web Services service. */
  cidrs?: string[];
  /** The ID of the prefix. */
  prefixListId?: string;
  /** The name of the prefix. */
  prefixListName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixListSchema: Schema<PrefixList> = s.object<PrefixList>(
  {
    cidrs: s.optional(s.array(s.string())),
    prefixListId: s.optional(s.string()),
    prefixListName: s.optional(s.string()),
    _keysMap: {
      cidrs: "Cidrs",
      prefixListId: "PrefixListId",
      prefixListName: "PrefixListName",
    },
  },
  { additionalProperties: s.json() },
);
