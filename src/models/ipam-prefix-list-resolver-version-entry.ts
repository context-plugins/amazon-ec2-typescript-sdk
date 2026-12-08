import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPrefixListResolverVersionEntry = {
  /** The CIDR block that was selected and synchronized in this resolver version. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPrefixListResolverVersionEntrySchema: Schema<IpamPrefixListResolverVersionEntry> =
  s.object<IpamPrefixListResolverVersionEntry>(
    {
      cidr: s.optional(s.string()),
      _keysMap: {
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
