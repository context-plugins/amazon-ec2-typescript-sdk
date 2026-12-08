import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientDataSchema, type ClientData } from "./client-data.js";
import { snapshotDiskContainerSchema, type SnapshotDiskContainer } from "./snapshot-disk-container.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionImportSnapshotRequest = {
  /** @default "ImportSnapshot" */
  action?: "ImportSnapshot";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  clientData?: ClientData;
  /** Token to enable idempotency for VM import requests. */
  clientToken?: string;
  /** The description string for the import snapshot task. */
  description?: string;
  diskContainer?: SnapshotDiskContainer;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Specifies whether the destination snapshot of the imported image should be encrypted. The
   * default KMS key for EBS is used unless you specify a non-default KMS key using KmsKeyId. For
   * more information, see Amazon EBS Encryption in the Amazon Elastic Compute Cloud User Guide.
   */
  encrypted?: boolean;
  /**
   * An identifier for the symmetric KMS key to use when creating the encrypted snapshot. This
   * parameter is only required if you want to use a non-default KMS key; if this parameter is not
   * specified, the default KMS key for EBS is used. If a KmsKeyId is specified, the Encrypted flag
   * must also be set. The KMS key identifier may be provided in any of the following formats: Key
   * ID Key alias ARN using key ID. The ID ARN contains the arn:aws:kms namespace, followed by the
   * Region of the key, the Amazon Web Services account ID of the key owner, the key namespace, and
   * then the key ID. For example, arn:aws:
   */
  kmsKeyId?: string;
  /** The name of the role to use when not using the default role, 'vmimport'. */
  roleName?: string;
  /** The tags to apply to the import snapshot task during creation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionImportSnapshotRequestSchema: Schema<ActionImportSnapshotRequest> =
  s.object<ActionImportSnapshotRequest>(
    {
      action: s.defaulted(s.literal("ImportSnapshot"), "ImportSnapshot"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientData: s.optional(s.lazy(() => clientDataSchema)),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      diskContainer: s.optional(s.lazy(() => snapshotDiskContainerSchema)),
      dryRun: s.optional(s.boolean()),
      encrypted: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      roleName: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientData: "ClientData",
        clientToken: "ClientToken",
        description: "Description",
        diskContainer: "DiskContainer",
        dryRun: "DryRun",
        encrypted: "Encrypted",
        kmsKeyId: "KmsKeyId",
        roleName: "RoleName",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
