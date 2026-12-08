import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceMetadataDefaultsResponseSchema,
  type InstanceMetadataDefaultsResponse,
} from "./instance-metadata-defaults-response.js";

export type GetInstanceMetadataDefaultsResult = {
  accountLevel?: InstanceMetadataDefaultsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceMetadataDefaultsResultSchema: Schema<GetInstanceMetadataDefaultsResult> =
  s.object<GetInstanceMetadataDefaultsResult>(
    {
      accountLevel: s.optional(s.lazy(() => instanceMetadataDefaultsResponseSchema)),
      _keysMap: {
        accountLevel: "AccountLevel",
      },
    },
    { additionalProperties: s.json() },
  );
