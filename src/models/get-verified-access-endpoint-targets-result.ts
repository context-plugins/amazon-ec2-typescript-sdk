import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessEndpointTargetSchema,
  type VerifiedAccessEndpointTarget,
} from "./verified-access-endpoint-target.js";

export type GetVerifiedAccessEndpointTargetsResult = {
  /** The Verified Access targets. */
  verifiedAccessEndpointTargets?: VerifiedAccessEndpointTarget[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVerifiedAccessEndpointTargetsResultSchema: Schema<GetVerifiedAccessEndpointTargetsResult> =
  s.object<GetVerifiedAccessEndpointTargetsResult>(
    {
      verifiedAccessEndpointTargets: s.optional(s.array(s.lazy(() => verifiedAccessEndpointTargetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        verifiedAccessEndpointTargets: "VerifiedAccessEndpointTargets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
