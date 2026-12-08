import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OperatorRequest = {
  /** The service provider that manages the resource. */
  principal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operatorRequestSchema: Schema<OperatorRequest> = s.object<OperatorRequest>(
  {
    principal: s.optional(s.string()),
    _keysMap: {
      principal: "Principal",
    },
  },
  { additionalProperties: s.json() },
);
