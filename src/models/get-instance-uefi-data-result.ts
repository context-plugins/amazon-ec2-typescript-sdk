import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceUefiDataResult = {
  /** The ID of the instance from which to retrieve the UEFI data. */
  instanceId?: string;
  /** Base64 representation of the non-volatile UEFI variable store. */
  uefiData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceUefiDataResultSchema: Schema<GetInstanceUefiDataResult> =
  s.object<GetInstanceUefiDataResult>(
    {
      instanceId: s.optional(s.string()),
      uefiData: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        uefiData: "UefiData",
      },
    },
    { additionalProperties: s.json() },
  );
