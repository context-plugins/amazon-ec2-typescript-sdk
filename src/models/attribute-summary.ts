import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionalSummarySchema, type RegionalSummary } from "./regional-summary.js";

export type AttributeSummary = {
  /** The name of the attribute. */
  attributeName?: string;
  /** The configuration value that is most frequently observed for the attribute. */
  mostFrequentValue?: string;
  /**
   * The number of accounts with the same configuration value for the attribute that is most
   * frequently observed.
   */
  numberOfMatchedAccounts?: number;
  /**
   * The number of accounts with a configuration value different from the most frequently observed
   * value for the attribute.
   */
  numberOfUnmatchedAccounts?: number;
  /** The summary report for each Region for the attribute. */
  regionalSummaries?: RegionalSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSummarySchema: Schema<AttributeSummary> = s.object<AttributeSummary>(
  {
    attributeName: s.optional(s.string()),
    mostFrequentValue: s.optional(s.string()),
    numberOfMatchedAccounts: s.optional(s.int()),
    numberOfUnmatchedAccounts: s.optional(s.int()),
    regionalSummaries: s.optional(s.array(s.lazy(() => regionalSummarySchema))),
    _keysMap: {
      attributeName: "AttributeName",
      mostFrequentValue: "MostFrequentValue",
      numberOfMatchedAccounts: "NumberOfMatchedAccounts",
      numberOfUnmatchedAccounts: "NumberOfUnmatchedAccounts",
      regionalSummaries: "RegionalSummaries",
    },
  },
  { additionalProperties: s.json() },
);
