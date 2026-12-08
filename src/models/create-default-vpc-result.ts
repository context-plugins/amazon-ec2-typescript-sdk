import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcSchema, type Vpc } from "./vpc.js";

export type CreateDefaultVpcResult = {
  vpc?: Vpc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDefaultVpcResultSchema: Schema<CreateDefaultVpcResult> = s.object<CreateDefaultVpcResult>(
  {
    vpc: s.optional(s.lazy(() => vpcSchema)),
    _keysMap: {
      vpc: "Vpc",
    },
  },
  { additionalProperties: s.json() },
);
