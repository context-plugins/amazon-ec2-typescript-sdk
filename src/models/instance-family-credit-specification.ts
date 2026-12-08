import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceFamilySchema, type InstanceFamily } from "./instance-family.js";

export type InstanceFamilyCreditSpecification = {
  /** The instance family. */
  instanceFamily?: InstanceFamily;
  /**
   * The default credit option for CPU usage of the instance family. Valid values are standard and
   * unlimited.
   */
  cpuCredits?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFamilyCreditSpecificationSchema: Schema<InstanceFamilyCreditSpecification> =
  s.object<InstanceFamilyCreditSpecification>(
    {
      instanceFamily: s.optional(s.lazy(() => instanceFamilySchema)),
      cpuCredits: s.optional(s.string()),
      _keysMap: {
        instanceFamily: "InstanceFamily",
        cpuCredits: "CpuCredits",
      },
    },
    { additionalProperties: s.json() },
  );
