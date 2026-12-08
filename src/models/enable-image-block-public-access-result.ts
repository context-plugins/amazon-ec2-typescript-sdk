import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageBlockPublicAccessStateEnableImageBlockPublicAccessResultSchema,
  type ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult,
} from "./image-block-public-access-state-enable-image-block-public-access-result.js";

export type EnableImageBlockPublicAccessResult = {
  /** Returns block-new-sharing if the request succeeds; otherwise, it returns an error. */
  imageBlockPublicAccessState?: ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableImageBlockPublicAccessResultSchema: Schema<EnableImageBlockPublicAccessResult> =
  s.object<EnableImageBlockPublicAccessResult>(
    {
      imageBlockPublicAccessState: s.optional(
        s.lazy(() => imageBlockPublicAccessStateEnableImageBlockPublicAccessResultSchema),
      ),
      _keysMap: {
        imageBlockPublicAccessState: "ImageBlockPublicAccessState",
      },
    },
    { additionalProperties: s.json() },
  );
