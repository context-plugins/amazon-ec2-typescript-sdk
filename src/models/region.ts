import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionGeographySchema, type RegionGeography } from "./region-geography.js";

export type Region = {
  /**
   * The Region opt-in status. The possible values are opt-in-not-required, opted-in, and
   * not-opted-in.
   */
  optInStatus?: string;
  /** The geography information for the Region. The geography is returned as a list. */
  geography?: RegionGeography[];
  /** The name of the Region. */
  regionName?: string;
  /** The Region service endpoint. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionSchema: Schema<Region> = s.object<Region>(
  {
    optInStatus: s.optional(s.string()),
    geography: s.optional(s.array(s.lazy(() => regionGeographySchema))),
    regionName: s.optional(s.string()),
    endpoint: s.optional(s.string()),
    _keysMap: {
      optInStatus: "OptInStatus",
      geography: "Geography",
      regionName: "RegionName",
      endpoint: "Endpoint",
    },
  },
  { additionalProperties: s.json() },
);
