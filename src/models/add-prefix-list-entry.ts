import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddPrefixListEntry = {
  /** The CIDR block. */
  cidr: string;
  /** A description for the entry. Constraints: Up to 255 characters in length. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addPrefixListEntrySchema: Schema<AddPrefixListEntry> = s.object<AddPrefixListEntry>(
  {
    cidr: s.string(),
    description: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
