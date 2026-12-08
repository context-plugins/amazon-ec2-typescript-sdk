import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeVariantNefrlfSchema, type AttributeVariantNefrlf } from "./attribute-variant-nefrlf.js";
import {
  loadPermissionModificationsSchema,
  type LoadPermissionModifications,
} from "./load-permission-modifications.js";
import { operationTypeSchema, type OperationType } from "./operation-type.js";

export type ActionModifyFpgaImageAttributeRequest = {
  /** @default "ModifyFpgaImageAttribute" */
  action?: "ModifyFpgaImageAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the AFI. */
  fpgaImageId: string;
  /** The name of the attribute. */
  attribute?: AttributeVariantNefrlf;
  /** The operation type. */
  operationType?: OperationType;
  /**
   * The Amazon Web Services account IDs. This parameter is valid only when modifying the
   * loadPermission attribute.
   */
  userIds?: string[];
  /** The user groups. This parameter is valid only when modifying the loadPermission attribute. */
  userGroups?: string[];
  /**
   * The product codes. After you add a product code to an AFI, it can't be removed. This parameter
   * is valid only when modifying the productCodes attribute.
   */
  productCodes?: string[];
  loadPermission?: LoadPermissionModifications;
  /** A description for the AFI. */
  description?: string;
  /** A name for the AFI. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyFpgaImageAttributeRequestSchema: Schema<ActionModifyFpgaImageAttributeRequest> =
  s.object<ActionModifyFpgaImageAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyFpgaImageAttribute"), "ModifyFpgaImageAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      fpgaImageId: s.string(),
      attribute: s.optional(s.lazy(() => attributeVariantNefrlfSchema)),
      operationType: s.optional(s.lazy(() => operationTypeSchema)),
      userIds: s.optional(s.array(s.string())),
      userGroups: s.optional(s.array(s.string())),
      productCodes: s.optional(s.array(s.string())),
      loadPermission: s.optional(s.lazy(() => loadPermissionModificationsSchema)),
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        fpgaImageId: "FpgaImageId",
        attribute: "Attribute",
        operationType: "OperationType",
        userIds: "UserIds",
        userGroups: "UserGroups",
        productCodes: "ProductCodes",
        loadPermission: "LoadPermission",
        description: "Description",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
