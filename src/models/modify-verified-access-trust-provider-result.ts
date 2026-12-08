import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessTrustProviderSchema,
  type VerifiedAccessTrustProvider,
} from "./verified-access-trust-provider.js";

export type ModifyVerifiedAccessTrustProviderResult = {
  verifiedAccessTrustProvider?: VerifiedAccessTrustProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessTrustProviderResultSchema: Schema<ModifyVerifiedAccessTrustProviderResult> =
  s.object<ModifyVerifiedAccessTrustProviderResult>(
    {
      verifiedAccessTrustProvider: s.optional(s.lazy(() => verifiedAccessTrustProviderSchema)),
      _keysMap: {
        verifiedAccessTrustProvider: "VerifiedAccessTrustProvider",
      },
    },
    { additionalProperties: s.json() },
  );
