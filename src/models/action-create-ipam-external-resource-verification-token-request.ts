import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateIpamExternalResourceVerificationTokenRequest = {
  /** @default "CreateIpamExternalResourceVerificationToken" */
  action?: "CreateIpamExternalResourceVerificationToken";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM that will create the token. */
  ipamId: string;
  /** Token tags. */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateIpamExternalResourceVerificationTokenRequestSchema: Schema<ActionCreateIpamExternalResourceVerificationTokenRequest> =
  s.object<ActionCreateIpamExternalResourceVerificationTokenRequest>(
    {
      action: s.defaulted(
        s.literal("CreateIpamExternalResourceVerificationToken"),
        "CreateIpamExternalResourceVerificationToken",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamId: "IpamId",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
