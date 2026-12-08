import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceImageMetadataSchema, type InstanceImageMetadata } from "./instance-image-metadata.js";

export type DescribeInstanceImageMetadataResult = {
  /** Information about the instance and the AMI used to launch the instance. */
  instanceImageMetadata?: InstanceImageMetadata[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceImageMetadataResultSchema: Schema<DescribeInstanceImageMetadataResult> =
  s.object<DescribeInstanceImageMetadataResult>(
    {
      instanceImageMetadata: s.optional(s.array(s.lazy(() => instanceImageMetadataSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceImageMetadata: "InstanceImageMetadata",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
