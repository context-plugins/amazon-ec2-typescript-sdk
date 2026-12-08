import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageSchema, type Image } from "./image.js";

export type DescribeImagesResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the images. */
  images?: Image[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImagesResultSchema: Schema<DescribeImagesResult> = s.object<DescribeImagesResult>(
  {
    nextToken: s.optional(s.string()),
    images: s.optional(s.array(s.lazy(() => imageSchema))),
    _keysMap: {
      nextToken: "NextToken",
      images: "Images",
    },
  },
  { additionalProperties: s.json() },
);
