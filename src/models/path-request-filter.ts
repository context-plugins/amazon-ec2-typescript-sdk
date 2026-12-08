import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestFilterPortRangeSchema, type RequestFilterPortRange } from "./request-filter-port-range.js";

export type PathRequestFilter = {
  /** The source IPv4 address. */
  sourceAddress?: string;
  sourcePortRange?: RequestFilterPortRange;
  /** The destination IPv4 address. */
  destinationAddress?: string;
  destinationPortRange?: RequestFilterPortRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathRequestFilterSchema: Schema<PathRequestFilter> = s.object<PathRequestFilter>(
  {
    sourceAddress: s.optional(s.string()),
    sourcePortRange: s.optional(s.lazy(() => requestFilterPortRangeSchema)),
    destinationAddress: s.optional(s.string()),
    destinationPortRange: s.optional(s.lazy(() => requestFilterPortRangeSchema)),
    _keysMap: {
      sourceAddress: "SourceAddress",
      sourcePortRange: "SourcePortRange",
      destinationAddress: "DestinationAddress",
      destinationPortRange: "DestinationPortRange",
    },
  },
  { additionalProperties: s.json() },
);
