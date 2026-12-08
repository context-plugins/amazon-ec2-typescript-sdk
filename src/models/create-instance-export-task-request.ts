import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportToS3TaskSpecificationSchema,
  type ExportToS3TaskSpecification,
} from "./export-to-s3-task-specification.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { targetEnvironmentSchema, type TargetEnvironment } from "./target-environment.js";

export type CreateInstanceExportTaskRequest = {
  /** The tags to apply to the export instance task during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * A description for the conversion task or the resource being exported. The maximum length is 255
   * characters.
   */
  description?: string;
  /** The ID of the instance. */
  instanceId: string;
  /** The target virtualization environment. */
  targetEnvironment: TargetEnvironment;
  exportToS3Task: ExportToS3TaskSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceExportTaskRequestSchema: Schema<CreateInstanceExportTaskRequest> =
  s.object<CreateInstanceExportTaskRequest>(
    {
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      description: s.optional(s.string()),
      instanceId: s.string(),
      targetEnvironment: targetEnvironmentSchema,
      exportToS3Task: exportToS3TaskSpecificationSchema,
      _keysMap: {
        tagSpecifications: "TagSpecifications",
        description: "Description",
        instanceId: "InstanceId",
        targetEnvironment: "TargetEnvironment",
        exportToS3Task: "ExportToS3Task",
      },
    },
    { additionalProperties: s.json() },
  );
