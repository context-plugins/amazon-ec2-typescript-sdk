import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceCreditSpecificationSchema,
  type InstanceCreditSpecification,
} from "./instance-credit-specification.js";

export type DescribeInstanceCreditSpecificationsResult = {
  /** Information about the credit option for CPU usage of an instance. */
  instanceCreditSpecifications?: InstanceCreditSpecification[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceCreditSpecificationsResultSchema: Schema<DescribeInstanceCreditSpecificationsResult> =
  s.object<DescribeInstanceCreditSpecificationsResult>(
    {
      instanceCreditSpecifications: s.optional(s.array(s.lazy(() => instanceCreditSpecificationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceCreditSpecifications: "InstanceCreditSpecifications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
