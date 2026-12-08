import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalAuthorityConfigurationSchema,
  type ExternalAuthorityConfiguration,
} from "./external-authority-configuration.js";

export type ModifyIpamScopeRequest = {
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

export const modifyIpamScopeRequestSchema: Schema<ModifyIpamScopeRequest> = s.object<ModifyIpamScopeRequest>(
  {
    dryRun: s.optional(s.boolean()),
    ipamScopeId: s.string(),
    description: s.optional(s.string()),
    externalAuthorityConfiguration: s.optional(s.lazy(() => externalAuthorityConfigurationSchema)),
    removeExternalAuthorityConfiguration: s.optional(s.boolean()),
    _keysMap: {
      dryRun: "DryRun",
      ipamScopeId: "IpamScopeId",
      description: "Description",
      externalAuthorityConfiguration: "ExternalAuthorityConfiguration",
      removeExternalAuthorityConfiguration: "RemoveExternalAuthorityConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
