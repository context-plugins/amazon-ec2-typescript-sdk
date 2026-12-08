import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageBlockPublicAccessStateSchema,
  type ImageBlockPublicAccessState,
} from "./image-block-public-access-state.js";

export type DisableImageBlockPublicAccessResult = {
  /** Returns unblocked if the request succeeds; otherwise, it returns an error. */
  imageBlockPublicAccessState?: ImageBlockPublicAccessState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableImageBlockPublicAccessResultSchema: Schema<DisableImageBlockPublicAccessResult> =
  s.object<DisableImageBlockPublicAccessResult>(
    {
      imageBlockPublicAccessState: s.optional(s.lazy(() => imageBlockPublicAccessStateSchema)),
      _keysMap: {
        imageBlockPublicAccessState: "ImageBlockPublicAccessState",
      },
    },
    { additionalProperties: s.json() },
  );
