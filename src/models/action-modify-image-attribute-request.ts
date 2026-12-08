import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  launchPermissionModificationsSchema,
  type LaunchPermissionModifications,
} from "./launch-permission-modifications.js";
import {
  operationTypeAmazonElasticComputeCloudImageAttributeApiSchema,
  type OperationTypeAmazonElasticComputeCloudImageAttributeApi,
} from "./operation-type-amazon-elastic-compute-cloud-image-attribute-api.js";

export type ActionModifyImageAttributeRequest = {
  /** @default "ModifyImageAttribute" */
  action?: "ModifyImageAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The name of the attribute to modify. Valid values: description | imdsSupport | launchPermission
   */
  attribute?: string;
  description?: AttributeValue;
  /** The ID of the AMI. */
  imageId: string;
  launchPermission?: LaunchPermissionModifications;
  /**
   * The operation type. This parameter can be used only when the Attribute parameter is
   * launchPermission.
   */
  operationType?: OperationTypeAmazonElasticComputeCloudImageAttributeApi;
  /** Not supported. */
  productCodes?: string[];
  /**
   * The user groups. This parameter can be used only when the Attribute parameter is
   * launchPermission.
   */
  userGroups?: string[];
  /**
   * The Amazon Web Services account IDs. This parameter can be used only when the Attribute
   * parameter is launchPermission.
   */
  userIds?: string[];
  /**
   * The value of the attribute being modified. This parameter can be used only when the Attribute
   * parameter is description or imdsSupport.
   */
  value?: string;
  /**
   * The Amazon Resource Name (ARN) of an organization. This parameter can be used only when the
   * Attribute parameter is launchPermission.
   */
  organizationArns?: string[];
  /**
   * The Amazon Resource Name (ARN) of an organizational unit (OU). This parameter can be used only
   * when the Attribute parameter is launchPermission.
   */
  organizationalUnitArns?: string[];
  imdsSupport?: AttributeValue;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyImageAttributeRequestSchema: Schema<ActionModifyImageAttributeRequest> =
  s.object<ActionModifyImageAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyImageAttribute"), "ModifyImageAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      attribute: s.optional(s.string()),
      description: s.optional(s.lazy(() => attributeValueSchema)),
      imageId: s.string(),
      launchPermission: s.optional(s.lazy(() => launchPermissionModificationsSchema)),
      operationType: s.optional(s.lazy(() => operationTypeAmazonElasticComputeCloudImageAttributeApiSchema)),
      productCodes: s.optional(s.array(s.string())),
      userGroups: s.optional(s.array(s.string())),
      userIds: s.optional(s.array(s.string())),
      value: s.optional(s.string()),
      organizationArns: s.optional(s.array(s.string())),
      organizationalUnitArns: s.optional(s.array(s.string())),
      imdsSupport: s.optional(s.lazy(() => attributeValueSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        attribute: "Attribute",
        description: "Description",
        imageId: "ImageId",
        launchPermission: "LaunchPermission",
        operationType: "OperationType",
        productCodes: "ProductCodes",
        userGroups: "UserGroups",
        userIds: "UserIds",
        value: "Value",
        organizationArns: "OrganizationArns",
        organizationalUnitArns: "OrganizationalUnitArns",
        imdsSupport: "ImdsSupport",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
