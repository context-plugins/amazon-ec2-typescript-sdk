import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  responseLaunchTemplateDataSchema,
  type ResponseLaunchTemplateData,
} from "./response-launch-template-data.js";

export type LaunchTemplateVersion = {
  /** The ID of the launch template. */
  launchTemplateId?: string;
  /** The name of the launch template. */
  launchTemplateName?: string;
  /** The version number. */
  versionNumber?: number;
  /** The description for the version. */
  versionDescription?: string;
  /** The time the version was created. */
  createTime?: Date;
  /** The principal that created the version. */
  createdBy?: string;
  /** Indicates whether the version is the default version. */
  defaultVersion?: boolean;
  launchTemplateData?: ResponseLaunchTemplateData;
  operator?: OperatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateVersionSchema: Schema<LaunchTemplateVersion> = s.object<LaunchTemplateVersion>(
  {
    launchTemplateId: s.optional(s.string()),
    launchTemplateName: s.optional(s.string()),
    versionNumber: s.optional(s.int()),
    versionDescription: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    defaultVersion: s.optional(s.boolean()),
    launchTemplateData: s.optional(s.lazy(() => responseLaunchTemplateDataSchema)),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    _keysMap: {
      launchTemplateId: "LaunchTemplateId",
      launchTemplateName: "LaunchTemplateName",
      versionNumber: "VersionNumber",
      versionDescription: "VersionDescription",
      createTime: "CreateTime",
      createdBy: "CreatedBy",
      defaultVersion: "DefaultVersion",
      launchTemplateData: "LaunchTemplateData",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
