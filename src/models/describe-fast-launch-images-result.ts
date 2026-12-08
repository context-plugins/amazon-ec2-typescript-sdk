import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeFastLaunchImagesSuccessItemSchema,
  type DescribeFastLaunchImagesSuccessItem,
} from "./describe-fast-launch-images-success-item.js";

export type DescribeFastLaunchImagesResult = {
  /**
   * A collection of details about the fast-launch enabled Windows images that meet the requested
   * criteria.
   */
  fastLaunchImages?: DescribeFastLaunchImagesSuccessItem[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFastLaunchImagesResultSchema: Schema<DescribeFastLaunchImagesResult> =
  s.object<DescribeFastLaunchImagesResult>(
    {
      fastLaunchImages: s.optional(s.array(s.lazy(() => describeFastLaunchImagesSuccessItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fastLaunchImages: "FastLaunchImages",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
