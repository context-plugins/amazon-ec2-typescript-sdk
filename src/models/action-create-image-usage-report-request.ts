import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageUsageResourceTypeRequestSchema,
  type ImageUsageResourceTypeRequest,
} from "./image-usage-resource-type-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateImageUsageReportRequest = {
  /** @default "CreateImageUsageReport" */
  action?: "CreateImageUsageReport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the image to report on. */
  imageId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The resource types to include in the report. */
  resourceTypes: ImageUsageResourceTypeRequest[];
  /**
   * The Amazon Web Services account IDs to include in the report. To include all accounts, omit
   * this parameter.
   */
  accountIds?: string[];
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * The tags to apply to the report on creation. The ResourceType must be set to
   * image-usage-report; any other value will cause the report creation to fail. To tag a report
   * after it has been created, see CreateTags.
   */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateImageUsageReportRequestSchema: Schema<ActionCreateImageUsageReportRequest> =
  s.object<ActionCreateImageUsageReportRequest>(
    {
      action: s.defaulted(s.literal("CreateImageUsageReport"), "CreateImageUsageReport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      dryRun: s.optional(s.boolean()),
      resourceTypes: s.array(s.lazy(() => imageUsageResourceTypeRequestSchema)),
      accountIds: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        dryRun: "DryRun",
        resourceTypes: "ResourceTypes",
        accountIds: "AccountIds",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
