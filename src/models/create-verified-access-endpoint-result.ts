import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessEndpointSchema, type VerifiedAccessEndpoint } from "./verified-access-endpoint.js";

export type CreateVerifiedAccessEndpointResult = {
  verifiedAccessEndpoint?: VerifiedAccessEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVerifiedAccessEndpointResultSchema: Schema<CreateVerifiedAccessEndpointResult> =
  s.object<CreateVerifiedAccessEndpointResult>(
    {
      verifiedAccessEndpoint: s.optional(s.lazy(() => verifiedAccessEndpointSchema)),
      _keysMap: {
        verifiedAccessEndpoint: "VerifiedAccessEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
