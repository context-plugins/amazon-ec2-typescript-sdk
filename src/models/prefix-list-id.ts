import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrefixListId = {
  /**
   * A description for the security group rule that references this prefix list ID. Constraints: Up
   * to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and
   * ._-:/()#,@[]+=;{}!$*
   */
  description?: string;
  /** The ID of the prefix. */
  prefixListId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixListIdSchema: Schema<PrefixListId> = s.object<PrefixListId>(
  {
    description: s.optional(s.string()),
    prefixListId: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      prefixListId: "PrefixListId",
    },
  },
  { additionalProperties: s.json() },
);
