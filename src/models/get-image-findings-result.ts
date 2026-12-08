import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageFindingSchema, type ImageFinding } from "./image-finding.js";

export type GetImageFindingsResult = {
  /** The Amazon Inspector findings for the AMI. */
  imageFindings?: ImageFinding[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageFindingsResultSchema: Schema<GetImageFindingsResult> = s.object<GetImageFindingsResult>(
  {
    imageFindings: s.optional(s.array(s.lazy(() => imageFindingSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      imageFindings: "ImageFindings",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
