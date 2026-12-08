import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessInstanceSchema, type VerifiedAccessInstance } from "./verified-access-instance.js";
import {
  verifiedAccessTrustProviderSchema,
  type VerifiedAccessTrustProvider,
} from "./verified-access-trust-provider.js";

export type DetachVerifiedAccessTrustProviderResult = {
  verifiedAccessTrustProvider?: VerifiedAccessTrustProvider;
  verifiedAccessInstance?: VerifiedAccessInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachVerifiedAccessTrustProviderResultSchema: Schema<DetachVerifiedAccessTrustProviderResult> =
  s.object<DetachVerifiedAccessTrustProviderResult>(
    {
      verifiedAccessTrustProvider: s.optional(s.lazy(() => verifiedAccessTrustProviderSchema)),
      verifiedAccessInstance: s.optional(s.lazy(() => verifiedAccessInstanceSchema)),
      _keysMap: {
        verifiedAccessTrustProvider: "VerifiedAccessTrustProvider",
        verifiedAccessInstance: "VerifiedAccessInstance",
      },
    },
    { additionalProperties: s.json() },
  );
