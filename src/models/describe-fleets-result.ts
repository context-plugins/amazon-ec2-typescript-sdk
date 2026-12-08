import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetDataSchema, type FleetData } from "./fleet-data.js";

export type DescribeFleetsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the EC2 Fleets. */
  fleets?: FleetData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetsResultSchema: Schema<DescribeFleetsResult> = s.object<DescribeFleetsResult>(
  {
    nextToken: s.optional(s.string()),
    fleets: s.optional(s.array(s.lazy(() => fleetDataSchema))),
    _keysMap: {
      nextToken: "NextToken",
      fleets: "Fleets",
    },
  },
  { additionalProperties: s.json() },
);
