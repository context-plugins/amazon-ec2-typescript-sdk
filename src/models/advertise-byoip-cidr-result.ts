import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byoipCidrSchema, type ByoipCidr } from "./byoip-cidr.js";

export type AdvertiseByoipCidrResult = {
  byoipCidr?: ByoipCidr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advertiseByoipCidrResultSchema: Schema<AdvertiseByoipCidrResult> =
  s.object<AdvertiseByoipCidrResult>(
    {
      byoipCidr: s.optional(s.lazy(() => byoipCidrSchema)),
      _keysMap: {
        byoipCidr: "ByoipCidr",
      },
    },
    { additionalProperties: s.json() },
  );
