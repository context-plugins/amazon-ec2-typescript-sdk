import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityBlockExtensionSchema, type CapacityBlockExtension } from "./capacity-block-extension.js";

export type DescribeCapacityBlockExtensionHistoryResult = {
  /**
   * Describes one or more of your Capacity Block extensions. The results describe only the Capacity
   * Block extensions in the Amazon Web Services Region that you're currently using.
   */
  capacityBlockExtensions?: CapacityBlockExtension[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityBlockExtensionHistoryResultSchema: Schema<DescribeCapacityBlockExtensionHistoryResult> =
  s.object<DescribeCapacityBlockExtensionHistoryResult>(
    {
      capacityBlockExtensions: s.optional(s.array(s.lazy(() => capacityBlockExtensionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityBlockExtensions: "CapacityBlockExtensions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
