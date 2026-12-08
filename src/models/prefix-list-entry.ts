import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrefixListEntry = {
  /** The CIDR block. */
  cidr?: string;
  /** The description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixListEntrySchema: Schema<PrefixListEntry> = s.object<PrefixListEntry>(
  {
    cidr: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
