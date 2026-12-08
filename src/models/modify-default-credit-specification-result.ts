import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceFamilyCreditSpecificationSchema,
  type InstanceFamilyCreditSpecification,
} from "./instance-family-credit-specification.js";

export type ModifyDefaultCreditSpecificationResult = {
  instanceFamilyCreditSpecification?: InstanceFamilyCreditSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDefaultCreditSpecificationResultSchema: Schema<ModifyDefaultCreditSpecificationResult> =
  s.object<ModifyDefaultCreditSpecificationResult>(
    {
      instanceFamilyCreditSpecification: s.optional(s.lazy(() => instanceFamilyCreditSpecificationSchema)),
      _keysMap: {
        instanceFamilyCreditSpecification: "InstanceFamilyCreditSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
