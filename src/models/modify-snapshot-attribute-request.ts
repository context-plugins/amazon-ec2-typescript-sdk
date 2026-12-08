import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeVariantVfyixnSchema, type AttributeVariantVfyixn } from "./attribute-variant-vfyixn.js";
import {
  createVolumePermissionModificationsSchema,
  type CreateVolumePermissionModifications,
} from "./create-volume-permission-modifications.js";
import {
  operationTypeAmazonElasticComputeCloudSnapshotAttributeApiSchema,
  type OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi,
} from "./operation-type-amazon-elastic-compute-cloud-snapshot-attribute-api.js";

export type ModifySnapshotAttributeRequest = {
  /** The snapshot attribute to modify. Only volume creation permissions can be modified. */
  attribute?: AttributeVariantVfyixn;
  createVolumePermission?: CreateVolumePermissionModifications;
  /** The group to modify for the snapshot. */
  groupNames?: string[];
  /** The type of operation to perform to the attribute. */
  operationType?: OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi;
  /** The ID of the snapshot. */
  snapshotId: string;
  /** The account ID to modify for the snapshot. */
  userIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifySnapshotAttributeRequestSchema: Schema<ModifySnapshotAttributeRequest> =
  s.object<ModifySnapshotAttributeRequest>(
    {
      attribute: s.optional(s.lazy(() => attributeVariantVfyixnSchema)),
      createVolumePermission: s.optional(s.lazy(() => createVolumePermissionModificationsSchema)),
      groupNames: s.optional(s.array(s.string())),
      operationType: s.optional(
        s.lazy(() => operationTypeAmazonElasticComputeCloudSnapshotAttributeApiSchema),
      ),
      snapshotId: s.string(),
      userIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        attribute: "Attribute",
        createVolumePermission: "CreateVolumePermission",
        groupNames: "GroupNames",
        operationType: "OperationType",
        snapshotId: "SnapshotId",
        userIds: "UserIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
