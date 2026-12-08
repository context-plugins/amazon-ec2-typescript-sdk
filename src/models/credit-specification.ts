import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreditSpecification = {
  /** The credit option for CPU usage of a T instance. Valid values: standard | unlimited */
  cpuCredits?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditSpecificationSchema: Schema<CreditSpecification> = s.object<CreditSpecification>(
  {
    cpuCredits: s.optional(s.string()),
    _keysMap: {
      cpuCredits: "CpuCredits",
    },
  },
  { additionalProperties: s.json() },
);
