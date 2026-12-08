import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageCriterionRequestSchema, type ImageCriterionRequest } from "./image-criterion-request.js";

export type ReplaceImageCriteriaInAllowedImagesSettingsRequest = {
  /**
   * The list of criteria that are evaluated to determine whether AMIs are discoverable and usable
   * in the account in the specified Amazon Web Services Region.
   */
  imageCriteria?: ImageCriterionRequest[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceImageCriteriaInAllowedImagesSettingsRequestSchema: Schema<ReplaceImageCriteriaInAllowedImagesSettingsRequest> =
  s.object<ReplaceImageCriteriaInAllowedImagesSettingsRequest>(
    {
      imageCriteria: s.optional(s.array(s.lazy(() => imageCriterionRequestSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        imageCriteria: "ImageCriteria",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
