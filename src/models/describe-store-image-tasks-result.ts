import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storeImageTaskResultSchema, type StoreImageTaskResult } from "./store-image-task-result.js";

export type DescribeStoreImageTasksResult = {
  /** The information about the AMI store tasks. */
  storeImageTaskResults?: StoreImageTaskResult[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStoreImageTasksResultSchema: Schema<DescribeStoreImageTasksResult> =
  s.object<DescribeStoreImageTasksResult>(
    {
      storeImageTaskResults: s.optional(s.array(s.lazy(() => storeImageTaskResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        storeImageTaskResults: "StoreImageTaskResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
