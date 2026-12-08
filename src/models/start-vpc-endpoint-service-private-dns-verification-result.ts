import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartVpcEndpointServicePrivateDnsVerificationResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  returnValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startVpcEndpointServicePrivateDnsVerificationResultSchema: Schema<StartVpcEndpointServicePrivateDnsVerificationResult> =
  s.object<StartVpcEndpointServicePrivateDnsVerificationResult>(
    {
      returnValue: s.optional(s.boolean()),
      _keysMap: {
        returnValue: "ReturnValue",
      },
    },
    { additionalProperties: s.json() },
  );
