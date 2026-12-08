import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreditSpecificationRequest = {
  /** The credit option for CPU usage of a T instance. Valid values: standard | unlimited */
  cpuCredits: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditSpecificationRequestSchema: Schema<CreditSpecificationRequest> =
  s.object<CreditSpecificationRequest>(
    {
      cpuCredits: s.string(),
      _keysMap: {
        cpuCredits: "CpuCredits",
      },
    },
    { additionalProperties: s.json() },
  );
