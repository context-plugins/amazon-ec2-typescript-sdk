import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeInfoFromInstanceRequirementsSchema,
  type InstanceTypeInfoFromInstanceRequirements,
} from "./instance-type-info-from-instance-requirements.js";

export type GetInstanceTypesFromInstanceRequirementsResult = {
  /** The instance types with the specified instance attributes. */
  instanceTypes?: InstanceTypeInfoFromInstanceRequirements[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceTypesFromInstanceRequirementsResultSchema: Schema<GetInstanceTypesFromInstanceRequirementsResult> =
  s.object<GetInstanceTypesFromInstanceRequirementsResult>(
    {
      instanceTypes: s.optional(s.array(s.lazy(() => instanceTypeInfoFromInstanceRequirementsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceTypes: "InstanceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
