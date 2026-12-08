import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customTagKeyValueRequestPairSchema,
  type CustomTagKeyValueRequestPair,
} from "./custom-tag-key-value-request-pair.js";

export type ActionAssociateApplicationStatusCheckRequest = {
  /** @default "AssociateApplicationStatusCheck" */
  action?: "AssociateApplicationStatusCheck";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the application status check to associate. */
  applicationStatusCheckId: string;
  /**
   * The tags to associate the application status check with. Each tag is a key-value pair. When you
   * associate tags, the application status check automatically monitors all instances that have the
   * specified tags.
   */
  targetTagAssociations?: CustomTagKeyValueRequestPair[];
  /** The IDs of the instances to associate with the application status check. */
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

export const actionAssociateApplicationStatusCheckRequestSchema: Schema<ActionAssociateApplicationStatusCheckRequest> =
  s.object<ActionAssociateApplicationStatusCheckRequest>(
    {
      action: s.defaulted(s.literal("AssociateApplicationStatusCheck"), "AssociateApplicationStatusCheck"),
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
