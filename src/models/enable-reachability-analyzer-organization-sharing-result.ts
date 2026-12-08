import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableReachabilityAnalyzerOrganizationSharingResult = {
  /** Returns true if the request succeeds; otherwise, returns an error. */
  returnValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableReachabilityAnalyzerOrganizationSharingResultSchema: Schema<EnableReachabilityAnalyzerOrganizationSharingResult> =
  s.object<EnableReachabilityAnalyzerOrganizationSharingResult>(
    {
      returnValue: s.optional(s.boolean()),
      _keysMap: {
        returnValue: "ReturnValue",
      },
    },
    { additionalProperties: s.json() },
  );
