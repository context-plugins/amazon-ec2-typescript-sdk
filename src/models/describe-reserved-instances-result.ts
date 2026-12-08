import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservedInstancesSchema, type ReservedInstances } from "./reserved-instances.js";

export type DescribeReservedInstancesResult = {
  /** A list of Reserved Instances. */
  reservedInstances?: ReservedInstances[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedInstancesResultSchema: Schema<DescribeReservedInstancesResult> =
  s.object<DescribeReservedInstancesResult>(
    {
      reservedInstances: s.optional(s.array(s.lazy(() => reservedInstancesSchema))),
      _keysMap: {
        reservedInstances: "ReservedInstances",
      },
    },
    { additionalProperties: s.json() },
  );
