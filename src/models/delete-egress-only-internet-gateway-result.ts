import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEgressOnlyInternetGatewayResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  returnCode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEgressOnlyInternetGatewayResultSchema: Schema<DeleteEgressOnlyInternetGatewayResult> =
  s.object<DeleteEgressOnlyInternetGatewayResult>(
    {
      returnCode: s.optional(s.boolean()),
      _keysMap: {
        returnCode: "ReturnCode",
      },
    },
    { additionalProperties: s.json() },
  );
