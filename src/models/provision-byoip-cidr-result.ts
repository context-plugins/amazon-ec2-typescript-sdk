import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byoipCidrSchema, type ByoipCidr } from "./byoip-cidr.js";

export type ProvisionByoipCidrResult = {
  byoipCidr?: ByoipCidr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionByoipCidrResultSchema: Schema<ProvisionByoipCidrResult> =
  s.object<ProvisionByoipCidrResult>(
    {
      byoipCidr: s.optional(s.lazy(() => byoipCidrSchema)),
      _keysMap: {
        byoipCidr: "ByoipCidr",
      },
    },
    { additionalProperties: s.json() },
  );
