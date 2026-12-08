import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageReferenceSchema, type ImageReference } from "./image-reference.js";

export type DescribeImageReferencesResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The resources that are referencing the specified images. */
  imageReferences?: ImageReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageReferencesResultSchema: Schema<DescribeImageReferencesResult> =
  s.object<DescribeImageReferencesResult>(
    {
      nextToken: s.optional(s.string()),
      imageReferences: s.optional(s.array(s.lazy(() => imageReferenceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        imageReferences: "ImageReferences",
      },
    },
    { additionalProperties: s.json() },
  );
