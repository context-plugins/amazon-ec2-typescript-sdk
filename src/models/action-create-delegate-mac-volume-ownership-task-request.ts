import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateDelegateMacVolumeOwnershipTaskRequest = {
  /** @default "CreateDelegateMacVolumeOwnershipTask" */
  action?: "CreateDelegateMacVolumeOwnershipTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the Amazon EC2 Mac instance. */
  instanceId: string;
  /**
   * Specifies the following credentials: Internal disk administrative user Username - Only the
   * default administrative user (aws-managed-user) is supported and it is used by default. You
   * can't specify a different administrative user. Password - If you did not change the default
   * password for aws-managed-user, specify the default password, which is blank. Otherwise, specify
   * your password. Amazon EBS root volume administrative user Username - If you did not change the
   * default administrative user, specify ec2-user. Otherwise, specify the username for your
   * administrative user. Password - Specify the pas
   */
  macCredentials: string;
  /** The tags to assign to the volume ownership delegation task. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDelegateMacVolumeOwnershipTaskRequestSchema: Schema<ActionCreateDelegateMacVolumeOwnershipTaskRequest> =
  s.object<ActionCreateDelegateMacVolumeOwnershipTaskRequest>(
    {
      action: s.defaulted(
        s.literal("CreateDelegateMacVolumeOwnershipTask"),
        "CreateDelegateMacVolumeOwnershipTask",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      macCredentials: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        instanceId: "InstanceId",
        macCredentials: "MacCredentials",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
