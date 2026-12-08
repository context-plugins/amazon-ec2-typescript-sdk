import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type AnalysisPacketHeader = {
  /** The destination addresses. */
  destinationAddresses?: string[];
  /** The destination port ranges. */
  destinationPortRanges?: PortRange[];
  /** The protocol. */
  protocol?: string;
  /** The source addresses. */
  sourceAddresses?: string[];
  /** The source port ranges. */
  sourcePortRanges?: PortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisPacketHeaderSchema: Schema<AnalysisPacketHeader> = s.object<AnalysisPacketHeader>(
  {
    destinationAddresses: s.optional(s.array(s.string())),
    destinationPortRanges: s.optional(s.array(s.lazy(() => portRangeSchema))),
    protocol: s.optional(s.string()),
    sourceAddresses: s.optional(s.array(s.string())),
    sourcePortRanges: s.optional(s.array(s.lazy(() => portRangeSchema))),
    _keysMap: {
      destinationAddresses: "DestinationAddresses",
      destinationPortRanges: "DestinationPortRanges",
      protocol: "Protocol",
      sourceAddresses: "SourceAddresses",
      sourcePortRanges: "SourcePortRanges",
    },
  },
  { additionalProperties: s.json() },
);
