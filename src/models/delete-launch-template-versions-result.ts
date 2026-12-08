import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteLaunchTemplateVersionsResponseErrorItemSchema,
  type DeleteLaunchTemplateVersionsResponseErrorItem,
} from "./delete-launch-template-versions-response-error-item.js";
import {
  deleteLaunchTemplateVersionsResponseSuccessItemSchema,
  type DeleteLaunchTemplateVersionsResponseSuccessItem,
} from "./delete-launch-template-versions-response-success-item.js";

export type DeleteLaunchTemplateVersionsResult = {
  /** Information about the launch template versions that were successfully deleted. */
  successfullyDeletedLaunchTemplateVersions?: DeleteLaunchTemplateVersionsResponseSuccessItem[];
  /** Information about the launch template versions that could not be deleted. */
  unsuccessfullyDeletedLaunchTemplateVersions?: DeleteLaunchTemplateVersionsResponseErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLaunchTemplateVersionsResultSchema: Schema<DeleteLaunchTemplateVersionsResult> =
  s.object<DeleteLaunchTemplateVersionsResult>(
    {
      successfullyDeletedLaunchTemplateVersions: s.optional(
        s.array(s.lazy(() => deleteLaunchTemplateVersionsResponseSuccessItemSchema)),
      ),
      unsuccessfullyDeletedLaunchTemplateVersions: s.optional(
        s.array(s.lazy(() => deleteLaunchTemplateVersionsResponseErrorItemSchema)),
      ),
      _keysMap: {
        successfullyDeletedLaunchTemplateVersions: "SuccessfullyDeletedLaunchTemplateVersions",
        unsuccessfullyDeletedLaunchTemplateVersions: "UnsuccessfullyDeletedLaunchTemplateVersions",
      },
    },
    { additionalProperties: s.json() },
  );
