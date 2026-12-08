import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterPortRangeSchema, type FilterPortRange } from "./filter-port-range.js";

export type PathFilter = {
  /** The source IPv4 address. */
  sourceAddress?: string;
  sourcePortRange?: FilterPortRange;
  /** The destination IPv4 address. */
  destinationAddress?: string;
  destinationPortRange?: FilterPortRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathFilterSchema: Schema<PathFilter> = s.object<PathFilter>(
  {
    sourceAddress: s.optional(s.string()),
    sourcePortRange: s.optional(s.lazy(() => filterPortRangeSchema)),
    destinationAddress: s.optional(s.string()),
    destinationPortRange: s.optional(s.lazy(() => filterPortRangeSchema)),
    _keysMap: {
      sourceAddress: "SourceAddress",
      sourcePortRange: "SourcePortRange",
      destinationAddress: "DestinationAddress",
      destinationPortRange: "DestinationPortRange",
    },
  },
  { additionalProperties: s.json() },
);
