import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns block-new-sharing if the request succeeds; otherwise, it returns an error. */
export const ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult = {
  BlockNewSharing: "block-new-sharing",
} as const;
export type ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult =
  | (typeof ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult)[keyof typeof ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult]
  | (string & {});

export const imageBlockPublicAccessStateEnableImageBlockPublicAccessResultSchema: EnumSchema<ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult> =
  s.enumOf<ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult>(
    ImageBlockPublicAccessStateEnableImageBlockPublicAccessResult,
  );
