import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessInstanceSchema, type VerifiedAccessInstance } from "./verified-access-instance.js";
import {
  verifiedAccessTrustProviderSchema,
  type VerifiedAccessTrustProvider,
} from "./verified-access-trust-provider.js";

export type AttachVerifiedAccessTrustProviderResult = {
  verifiedAccessTrustProvider?: VerifiedAccessTrustProvider;
  verifiedAccessInstance?: VerifiedAccessInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachVerifiedAccessTrustProviderResultSchema: Schema<AttachVerifiedAccessTrustProviderResult> =
  s.object<AttachVerifiedAccessTrustProviderResult>(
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
