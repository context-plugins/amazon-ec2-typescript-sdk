import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemovePrefixListEntry = {
  /** The CIDR block. */
  cidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removePrefixListEntrySchema: Schema<RemovePrefixListEntry> = s.object<RemovePrefixListEntry>(
  {
    cidr: s.string(),
    _keysMap: {
      cidr: "Cidr",
    },
  },
  { additionalProperties: s.json() },
);
