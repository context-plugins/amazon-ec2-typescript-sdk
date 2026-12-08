import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceCreditSpecificationRequest = {
  /** The ID of the instance. */
  instanceId: string;
  /**
   * The credit option for CPU usage of the instance. Valid values: standard | unlimited T3
   * instances with host tenancy do not support the unlimited CPU credit option.
   */
  cpuCredits?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCreditSpecificationRequestSchema: Schema<InstanceCreditSpecificationRequest> =
  s.object<InstanceCreditSpecificationRequest>(
    {
      instanceId: s.string(),
      cpuCredits: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        cpuCredits: "CpuCredits",
      },
    },
    { additionalProperties: s.json() },
  );
