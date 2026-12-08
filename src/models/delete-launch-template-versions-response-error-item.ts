import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseErrorModelSchema, type ResponseErrorModel } from "./response-error-model.js";

export type DeleteLaunchTemplateVersionsResponseErrorItem = {
  /** The ID of the launch template. */
  launchTemplateId?: string;
  /** The name of the launch template. */
  launchTemplateName?: string;
  /** The version number of the launch template. */
  versionNumber?: number;
  responseError?: ResponseErrorModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLaunchTemplateVersionsResponseErrorItemSchema: Schema<DeleteLaunchTemplateVersionsResponseErrorItem> =
  s.object<DeleteLaunchTemplateVersionsResponseErrorItem>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      versionNumber: s.optional(s.int()),
      responseError: s.optional(s.lazy(() => responseErrorModelSchema)),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        versionNumber: "VersionNumber",
        responseError: "ResponseError",
      },
    },
    { additionalProperties: s.json() },
  );
