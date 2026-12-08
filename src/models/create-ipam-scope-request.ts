import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalAuthorityConfigurationSchema,
  type ExternalAuthorityConfiguration,
} from "./external-authority-configuration.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateIpamScopeRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM for which you're creating this scope. */
  ipamId: string;
  /** A description for the scope you're creating. */
  description?: string;
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  externalAuthorityConfiguration?: ExternalAuthorityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpamScopeRequestSchema: Schema<CreateIpamScopeRequest> = s.object<CreateIpamScopeRequest>(
  {
    dryRun: s.optional(s.boolean()),
    ipamId: s.string(),
    description: s.optional(s.string()),
    tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
    clientToken: s.optional(s.string()),
    externalAuthorityConfiguration: s.optional(s.lazy(() => externalAuthorityConfigurationSchema)),
    _keysMap: {
      dryRun: "DryRun",
      ipamId: "IpamId",
      description: "Description",
      tagSpecifications: "TagSpecifications",
      clientToken: "ClientToken",
      externalAuthorityConfiguration: "ExternalAuthorityConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
