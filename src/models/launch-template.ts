import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import { tagSchema, type Tag } from "./tag.js";

export type LaunchTemplate = {
  /** The ID of the launch template. */
  launchTemplateId?: string;
  /** The name of the launch template. */
  launchTemplateName?: string;
  /** The time launch template was created. */
  createTime?: Date;
  /** The principal that created the launch template. */
  createdBy?: string;
  /** The version number of the default version of the launch template. */
  defaultVersionNumber?: number;
  /** The version number of the latest version of the launch template. */
  latestVersionNumber?: number;
  /** The tags for the launch template. */
  tags?: Tag[];
  operator?: OperatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSchema: Schema<LaunchTemplate> = s.object<LaunchTemplate>(
  {
    launchTemplateId: s.optional(s.string()),
    launchTemplateName: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    defaultVersionNumber: s.optional(s.int()),
    latestVersionNumber: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    _keysMap: {
      launchTemplateId: "LaunchTemplateId",
      launchTemplateName: "LaunchTemplateName",
      createTime: "CreateTime",
      createdBy: "CreatedBy",
      defaultVersionNumber: "DefaultVersionNumber",
      latestVersionNumber: "LatestVersionNumber",
      tags: "Tags",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
