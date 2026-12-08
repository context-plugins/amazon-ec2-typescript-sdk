import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceImageCriteriaInAllowedImagesSettingsResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  returnValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceImageCriteriaInAllowedImagesSettingsResultSchema: Schema<ReplaceImageCriteriaInAllowedImagesSettingsResult> =
  s.object<ReplaceImageCriteriaInAllowedImagesSettingsResult>(
    {
      returnValue: s.optional(s.boolean()),
      _keysMap: {
        returnValue: "ReturnValue",
      },
    },
    { additionalProperties: s.json() },
  );
