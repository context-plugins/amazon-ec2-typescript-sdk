import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns unblocked if the request succeeds; otherwise, it returns an error. */
export const ImageBlockPublicAccessState = {
  Unblocked: "unblocked",
} as const;
export type ImageBlockPublicAccessState =
  | (typeof ImageBlockPublicAccessState)[keyof typeof ImageBlockPublicAccessState]
  | (string & {});

export const imageBlockPublicAccessStateSchema: EnumSchema<ImageBlockPublicAccessState> =
  s.enumOf<ImageBlockPublicAccessState>(ImageBlockPublicAccessState);
