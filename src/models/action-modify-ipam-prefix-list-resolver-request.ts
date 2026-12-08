import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverRuleRequestSchema,
  type IpamPrefixListResolverRuleRequest,
} from "./ipam-prefix-list-resolver-rule-request.js";

export type ActionModifyIpamPrefixListResolverRequest = {
  /** @default "ModifyIpamPrefixListResolver" */
  action?: "ModifyIpamPrefixListResolver";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM prefix list resolver to modify. */
  ipamPrefixListResolverId: string;
  /** A new description for the IPAM prefix list resolver. */
  description?: string;
  /**
   * The updated CIDR selection rules for the resolver. These rules replace the existing rules
   * entirely.
   */
  rules?: IpamPrefixListResolverRuleRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpamPrefixListResolverRequestSchema: Schema<ActionModifyIpamPrefixListResolverRequest> =
  s.object<ActionModifyIpamPrefixListResolverRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpamPrefixListResolver"), "ModifyIpamPrefixListResolver"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPrefixListResolverId: s.string(),
      description: s.optional(s.string()),
      rules: s.optional(s.array(s.lazy(() => ipamPrefixListResolverRuleRequestSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPrefixListResolverId: "IpamPrefixListResolverId",
        description: "Description",
        rules: "Rules",
      },
    },
    { additionalProperties: s.json() },
  );
