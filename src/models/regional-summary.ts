import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionalSummary = {
  /** The Amazon Web Services Region. */
  regionName?: string;
  /**
   * The number of accounts in the Region with the same configuration value for the attribute that
   * is most frequently observed.
   */
  numberOfMatchedAccounts?: number;
  /**
   * The number of accounts in the Region with a configuration value different from the most
   * frequently observed value for the attribute.
   */
  numberOfUnmatchedAccounts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionalSummarySchema: Schema<RegionalSummary> = s.object<RegionalSummary>(
  {
    regionName: s.optional(s.string()),
    numberOfMatchedAccounts: s.optional(s.int()),
    numberOfUnmatchedAccounts: s.optional(s.int()),
    _keysMap: {
      regionName: "RegionName",
      numberOfMatchedAccounts: "NumberOfMatchedAccounts",
      numberOfUnmatchedAccounts: "NumberOfUnmatchedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
