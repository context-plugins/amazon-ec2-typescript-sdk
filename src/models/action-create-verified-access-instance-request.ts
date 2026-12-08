import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateVerifiedAccessInstanceRequest = {
  /** @default "CreateVerifiedAccessInstance" */
  action?: "CreateVerifiedAccessInstance";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A description for the Verified Access instance. */
  description?: string;
  /** The tags to assign to the Verified Access instance. */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Enable or disable support for Federal Information Processing Standards (FIPS) on the instance.
   */
  fipsEnabled?: boolean;
  /** The custom subdomain. */
  cidrEndpointsCustomSubDomain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVerifiedAccessInstanceRequestSchema: Schema<ActionCreateVerifiedAccessInstanceRequest> =
  s.object<ActionCreateVerifiedAccessInstanceRequest>(
    {
      action: s.defaulted(s.literal("CreateVerifiedAccessInstance"), "CreateVerifiedAccessInstance"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      description: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      fipsEnabled: s.optional(s.boolean()),
      cidrEndpointsCustomSubDomain: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        fipsEnabled: "FIPSEnabled",
        cidrEndpointsCustomSubDomain: "CidrEndpointsCustomSubDomain",
      },
    },
    { additionalProperties: s.json() },
  );
