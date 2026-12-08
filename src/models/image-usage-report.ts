import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageUsageResourceTypeSchema, type ImageUsageResourceType } from "./image-usage-resource-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImageUsageReport = {
  /** The ID of the image that was specified when the report was created. */
  imageId?: string;
  /** The ID of the report. */
  reportId?: string;
  /** The resource types that were specified when the report was created. */
  resourceTypes?: ImageUsageResourceType[];
  /**
   * The IDs of the Amazon Web Services accounts that were specified when the report was created.
   */
  accountIds?: string[];
  /**
   * The current state of the report. Possible values: available - The report is available to view.
   * pending - The report is being created and not available to view. error - The report could not
   * be created.
   */
  state?: string;
  /** Provides additional details when the report is in an error state. */
  stateReason?: string;
  /** The date and time when the report was created. */
  creationTime?: Date;
  /**
   * The date and time when Amazon EC2 will delete the report (30 days after the report was
   * created).
   */
  expirationTime?: Date;
  /** Any tags assigned to the report. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageUsageReportSchema: Schema<ImageUsageReport> = s.object<ImageUsageReport>(
  {
    imageId: s.optional(s.string()),
    reportId: s.optional(s.string()),
    resourceTypes: s.optional(s.array(s.lazy(() => imageUsageResourceTypeSchema))),
    accountIds: s.optional(s.array(s.string())),
    state: s.optional(s.string()),
    stateReason: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    expirationTime: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      imageId: "ImageId",
      reportId: "ReportId",
      resourceTypes: "ResourceTypes",
      accountIds: "AccountIds",
      state: "State",
      stateReason: "StateReason",
      creationTime: "CreationTime",
      expirationTime: "ExpirationTime",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
