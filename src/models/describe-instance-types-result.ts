import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeInfoSchema, type InstanceTypeInfo } from "./instance-type-info.js";

export type DescribeInstanceTypesResult = {
  /** The instance type. */
  instanceTypes?: InstanceTypeInfo[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceTypesResultSchema: Schema<DescribeInstanceTypesResult> =
  s.object<DescribeInstanceTypesResult>(
    {
      instanceTypes: s.optional(s.array(s.lazy(() => instanceTypeInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceTypes: "InstanceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
