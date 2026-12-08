import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalIdFormatSchema, type PrincipalIdFormat } from "./principal-id-format.js";

export type DescribePrincipalIdFormatResult = {
  /** Information about the ID format settings for the ARN. */
  principals?: PrincipalIdFormat[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePrincipalIdFormatResultSchema: Schema<DescribePrincipalIdFormatResult> =
  s.object<DescribePrincipalIdFormatResult>(
    {
      principals: s.optional(s.array(s.lazy(() => principalIdFormatSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        principals: "Principals",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
