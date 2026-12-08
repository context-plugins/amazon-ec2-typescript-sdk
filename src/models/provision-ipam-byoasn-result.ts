import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byoasnSchema, type Byoasn } from "./byoasn.js";

export type ProvisionIpamByoasnResult = {
  byoasn?: Byoasn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionIpamByoasnResultSchema: Schema<ProvisionIpamByoasnResult> =
  s.object<ProvisionIpamByoasnResult>(
    {
      byoasn: s.optional(s.lazy(() => byoasnSchema)),
      _keysMap: {
        byoasn: "Byoasn",
      },
    },
    { additionalProperties: s.json() },
  );
