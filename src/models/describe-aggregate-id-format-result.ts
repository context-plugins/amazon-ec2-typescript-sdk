import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idFormatSchema, type IdFormat } from "./id-format.js";

export type DescribeAggregateIdFormatResult = {
  /**
   * Indicates whether all resource types in the Region are configured to use longer IDs. This value
   * is only true if all users are configured to use longer IDs for all resources types in the
   * Region.
   */
  useLongIdsAggregated?: boolean;
  /** Information about each resource's ID format. */
  statuses?: IdFormat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAggregateIdFormatResultSchema: Schema<DescribeAggregateIdFormatResult> =
  s.object<DescribeAggregateIdFormatResult>(
    {
      useLongIdsAggregated: s.optional(s.boolean()),
      statuses: s.optional(s.array(s.lazy(() => idFormatSchema))),
      _keysMap: {
        useLongIdsAggregated: "UseLongIdsAggregated",
        statuses: "Statuses",
      },
    },
    { additionalProperties: s.json() },
  );
