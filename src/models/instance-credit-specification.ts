import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceCreditSpecification = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The credit option for CPU usage of the instance. Valid values: standard | unlimited */
  cpuCredits?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCreditSpecificationSchema: Schema<InstanceCreditSpecification> =
  s.object<InstanceCreditSpecification>(
    {
      instanceId: s.optional(s.string()),
      cpuCredits: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        cpuCredits: "CpuCredits",
      },
    },
    { additionalProperties: s.json() },
  );
