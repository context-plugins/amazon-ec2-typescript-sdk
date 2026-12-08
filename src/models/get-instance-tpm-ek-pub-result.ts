import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyFormatGetInstanceTpmEkPubResultSchema,
  type KeyFormatGetInstanceTpmEkPubResult,
} from "./key-format-get-instance-tpm-ek-pub-result.js";
import {
  keyTypeGetInstanceTpmEkPubResultSchema,
  type KeyTypeGetInstanceTpmEkPubResult,
} from "./key-type-get-instance-tpm-ek-pub-result.js";

export type GetInstanceTpmEkPubResult = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The public endorsement key type. */
  keyType?: KeyTypeGetInstanceTpmEkPubResult;
  /** The public endorsement key format. */
  keyFormat?: KeyFormatGetInstanceTpmEkPubResult;
  /** The public endorsement key material. */
  keyValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceTpmEkPubResultSchema: Schema<GetInstanceTpmEkPubResult> =
  s.object<GetInstanceTpmEkPubResult>(
    {
      instanceId: s.optional(s.string()),
      keyType: s.optional(s.lazy(() => keyTypeGetInstanceTpmEkPubResultSchema)),
      keyFormat: s.optional(s.lazy(() => keyFormatGetInstanceTpmEkPubResultSchema)),
      keyValue: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        keyType: "KeyType",
        keyFormat: "KeyFormat",
        keyValue: "KeyValue",
      },
    },
    { additionalProperties: s.json() },
  );
