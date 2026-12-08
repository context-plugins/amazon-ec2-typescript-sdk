import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseTypeSchema, type SseType } from "./sse-type.js";

export type GetEbsEncryptionByDefaultResult = {
  /** Indicates whether encryption by default is enabled. */
  ebsEncryptionByDefault?: boolean;
  /** Reserved for future use. */
  sseType?: SseType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEbsEncryptionByDefaultResultSchema: Schema<GetEbsEncryptionByDefaultResult> =
  s.object<GetEbsEncryptionByDefaultResult>(
    {
      ebsEncryptionByDefault: s.optional(s.boolean()),
      sseType: s.optional(s.lazy(() => sseTypeSchema)),
      _keysMap: {
        ebsEncryptionByDefault: "EbsEncryptionByDefault",
        sseType: "SseType",
      },
    },
    { additionalProperties: s.json() },
  );
