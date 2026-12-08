import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EfaInfo = {
  /** The maximum number of Elastic Fabric Adapters for the instance type. */
  maximumEfaInterfaces?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efaInfoSchema: Schema<EfaInfo> = s.object<EfaInfo>(
  {
    maximumEfaInterfaces: s.optional(s.int()),
    _keysMap: {
      maximumEfaInterfaces: "MaximumEfaInterfaces",
    },
  },
  { additionalProperties: s.json() },
);
