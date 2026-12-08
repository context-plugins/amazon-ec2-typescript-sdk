import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableVpcClassicLinkDnsSupportResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableVpcClassicLinkDnsSupportResultSchema: Schema<DisableVpcClassicLinkDnsSupportResult> =
  s.object<DisableVpcClassicLinkDnsSupportResult>(
    {
      return: s.optional(s.boolean()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
