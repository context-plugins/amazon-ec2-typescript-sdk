import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalAuthorityConfigurationSchema,
  type ExternalAuthorityConfiguration,
} from "./external-authority-configuration.js";

export type ActionModifyIpamScopeRequest = {
  /** @default "ModifyIpamScope" */
  action?: "ModifyIpamScope";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the scope you want to modify. */
  ipamScopeId: string;
  /** The description of the scope you want to modify. */
  description?: string;
  externalAuthorityConfiguration?: ExternalAuthorityConfiguration;
  /** Remove the external authority configuration. true to remove. */
  removeExternalAuthorityConfiguration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamScopeRequestSchema: Schema<ActionModifyIpamScopeRequest> =
  s.object<ActionModifyIpamScopeRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpamScope"), "ModifyIpamScope"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamScopeId: s.string(),
      description: s.optional(s.string()),
      externalAuthorityConfiguration: s.optional(s.lazy(() => externalAuthorityConfigurationSchema)),
      removeExternalAuthorityConfiguration: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamScopeId: "IpamScopeId",
        description: "Description",
        externalAuthorityConfiguration: "ExternalAuthorityConfiguration",
        removeExternalAuthorityConfiguration: "RemoveExternalAuthorityConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
