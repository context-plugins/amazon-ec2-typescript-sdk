import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstancesModificationSchema,
  type ReservedInstancesModification,
} from "./reserved-instances-modification.js";

export type DescribeReservedInstancesModificationsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** The Reserved Instance modification information. */
  reservedInstancesModifications?: ReservedInstancesModification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedInstancesModificationsResultSchema: Schema<DescribeReservedInstancesModificationsResult> =
  s.object<DescribeReservedInstancesModificationsResult>(
    {
      nextToken: s.optional(s.string()),
      reservedInstancesModifications: s.optional(s.array(s.lazy(() => reservedInstancesModificationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservedInstancesModifications: "ReservedInstancesModifications",
      },
    },
    { additionalProperties: s.json() },
  );
