import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLaunchTemplateVersionsResponseSuccessItem = {
  /** The ID of the launch template. */
  launchTemplateId?: string;
  /** The name of the launch template. */
  launchTemplateName?: string;
  /** The version number of the launch template. */
  versionNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLaunchTemplateVersionsResponseSuccessItemSchema: Schema<DeleteLaunchTemplateVersionsResponseSuccessItem> =
  s.object<DeleteLaunchTemplateVersionsResponseSuccessItem>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      versionNumber: s.optional(s.int()),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        versionNumber: "VersionNumber",
      },
    },
    { additionalProperties: s.json() },
  );
