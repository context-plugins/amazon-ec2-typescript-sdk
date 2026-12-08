import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customTagKeyValueRequestPairSchema,
  type CustomTagKeyValueRequestPair,
} from "./custom-tag-key-value-request-pair.js";

export type ActionDisassociateApplicationStatusCheckRequest = {
  /** @default "DisassociateApplicationStatusCheck" */
  action?: "DisassociateApplicationStatusCheck";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the application status check to disassociate. */
  applicationStatusCheckId: string;
  /**
   * The tags to disassociate from the application status check. Specify the same key-value pairs
   * that were used during association.
   */
  targetTagAssociations?: CustomTagKeyValueRequestPair[];
  /** The IDs of the instances to disassociate from the application status check. */
  instanceIds?: string[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no
   * more than one time. If you retry a request with the same token, the service ignores the request
   * but does not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisassociateApplicationStatusCheckRequestSchema: Schema<ActionDisassociateApplicationStatusCheckRequest> =
  s.object<ActionDisassociateApplicationStatusCheckRequest>(
    {
      action: s.defaulted(
        s.literal("DisassociateApplicationStatusCheck"),
        "DisassociateApplicationStatusCheck",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      applicationStatusCheckId: s.string(),
      targetTagAssociations: s.optional(s.array(s.lazy(() => customTagKeyValueRequestPairSchema))),
      instanceIds: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        applicationStatusCheckId: "ApplicationStatusCheckId",
        targetTagAssociations: "TargetTagAssociations",
        instanceIds: "InstanceIds",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
