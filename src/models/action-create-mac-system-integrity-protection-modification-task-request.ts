import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  macSystemIntegrityProtectionConfigurationRequestSchema,
  type MacSystemIntegrityProtectionConfigurationRequest,
} from "./mac-system-integrity-protection-configuration-request.js";
import {
  macSystemIntegrityProtectionStatusSchema,
  type MacSystemIntegrityProtectionStatus,
} from "./mac-system-integrity-protection-status.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateMacSystemIntegrityProtectionModificationTaskRequest = {
  /** @default "CreateMacSystemIntegrityProtectionModificationTask" */
  action?: "CreateMacSystemIntegrityProtectionModificationTask";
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
   * [Apple silicon Mac instances only] Specifies the following credentials: Internal disk
   * administrative user Username - Only the default administrative user (aws-managed-user) is
   * supported and it is used by default. You can't specify a different administrative user.
   * Password - If you did not change the default password for aws-managed-user, specify the default
   * password, which is blank. Otherwise, specify your password. Amazon EBS root volume
   * administrative user Username - If you did not change the default administrative user, specify
   * ec2-user. Otherwise, specify the username for your administrati
   */
  macCredentials?: string;
  macSystemIntegrityProtectionConfiguration?: MacSystemIntegrityProtectionConfigurationRequest;
  /**
   * Specifies the overall SIP status for the instance. To enable all SIP settings, specify enabled.
   * To disable all SIP settings, specify disabled.
   */
  macSystemIntegrityProtectionStatus: MacSystemIntegrityProtectionStatus;
  /** Specifies tags to apply to the SIP modification task. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateMacSystemIntegrityProtectionModificationTaskRequestSchema: Schema<ActionCreateMacSystemIntegrityProtectionModificationTaskRequest> =
  s.object<ActionCreateMacSystemIntegrityProtectionModificationTaskRequest>(
    {
      action: s.defaulted(
        s.literal("CreateMacSystemIntegrityProtectionModificationTask"),
        "CreateMacSystemIntegrityProtectionModificationTask",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      macCredentials: s.optional(s.string()),
      macSystemIntegrityProtectionConfiguration: s.optional(
        s.lazy(() => macSystemIntegrityProtectionConfigurationRequestSchema),
      ),
      macSystemIntegrityProtectionStatus: macSystemIntegrityProtectionStatusSchema,
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        instanceId: "InstanceId",
        macCredentials: "MacCredentials",
        macSystemIntegrityProtectionConfiguration: "MacSystemIntegrityProtectionConfiguration",
        macSystemIntegrityProtectionStatus: "MacSystemIntegrityProtectionStatus",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
