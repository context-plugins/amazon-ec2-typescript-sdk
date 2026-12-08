import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyPublicIpDnsNameOptionsResult = {
  /** Whether or not the request was successful. */
  successful?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyPublicIpDnsNameOptionsResultSchema: Schema<ModifyPublicIpDnsNameOptionsResult> =
  s.object<ModifyPublicIpDnsNameOptionsResult>(
    {
      successful: s.optional(s.boolean()),
      _keysMap: {
        successful: "Successful",
      },
    },
    { additionalProperties: s.json() },
  );
