import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createVolumePermissionSchema, type CreateVolumePermission } from "./create-volume-permission.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";

export type DescribeSnapshotAttributeResult = {
  /** The product codes. */
  productCodes?: ProductCode[];
  /** The ID of the EBS snapshot. */
  snapshotId?: string;
  /** The users and groups that have the permissions for creating volumes from the snapshot. */
  createVolumePermissions?: CreateVolumePermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSnapshotAttributeResultSchema: Schema<DescribeSnapshotAttributeResult> =
  s.object<DescribeSnapshotAttributeResult>(
    {
      productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
      snapshotId: s.optional(s.string()),
      createVolumePermissions: s.optional(s.array(s.lazy(() => createVolumePermissionSchema))),
      _keysMap: {
        productCodes: "ProductCodes",
        snapshotId: "SnapshotId",
        createVolumePermissions: "CreateVolumePermissions",
      },
    },
    { additionalProperties: s.json() },
  );
