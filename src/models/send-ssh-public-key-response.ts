import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendSshPublicKeyResponse = {
  /** The ID of the request. Please provide this ID when contacting AWS Support for assistance. */
  requestId?: string;
  /** Is true if the request succeeds and an error otherwise. */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendSshPublicKeyResponseSchema: Schema<SendSshPublicKeyResponse> =
  s.object<SendSshPublicKeyResponse>(
    {
      requestId: s.optional(s.string()),
      success: s.optional(s.boolean()),
      _keysMap: {
        requestId: "RequestId",
        success: "Success",
      },
    },
    { additionalProperties: s.json() },
  );
