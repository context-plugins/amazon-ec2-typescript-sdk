import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApiSchema,
  type AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi,
} from "./address-family-amazon-elastic-compute-cloud-ipam-prefix-list-resolver-api.js";
import {
  ipamPrefixListResolverRuleRequestSchema,
  type IpamPrefixListResolverRuleRequest,
} from "./ipam-prefix-list-resolver-rule-request.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";

export type ActionCreateIpamPrefixListResolverRequest = {
  /** @default "CreateIpamPrefixListResolver" */
  action?: "CreateIpamPrefixListResolver";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The ID of the IPAM that will serve as the source of the IP address database for CIDR selection.
   * The IPAM must be in the Advanced tier to use this feature.
   */
  ipamId: string;
  /**
   * A description for the IPAM prefix list resolver to help you identify its purpose and
   * configuration.
   */
  description?: string;
  /**
   * The address family for the IPAM prefix list resolver. Valid values are ipv4 and ipv6. You must
   * create separate resolvers for IPv4 and IPv6 CIDRs as they cannot be mixed in the same resolver.
   */
  addressFamily: AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi;
  /**
   * The CIDR selection rules for the resolver. CIDR selection rules define the business logic for
   * selecting CIDRs from IPAM. If a CIDR matches any of the rules, it will be included. If a rule
   * has multiple conditions, the CIDR has to match every condition of that rule. You can create a
   * prefix list resolver without any CIDR selection rules, but it will generate empty versions
   * (containing no CIDRs) until you add rules.
   */
  rules?: IpamPrefixListResolverRuleRequest[];
  /**
   * The tags to apply to the IPAM prefix list resolver during creation. Tags help you organize and
   * manage your Amazon Web Services resources.
   */
  tagSpecifications?: TagSpecificationAmazonElasticComputeCloudFlowLogApi[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateIpamPrefixListResolverRequestSchema: Schema<ActionCreateIpamPrefixListResolverRequest> =
  s.object<ActionCreateIpamPrefixListResolverRequest>(
    {
      action: s.defaulted(s.literal("CreateIpamPrefixListResolver"), "CreateIpamPrefixListResolver"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      description: s.optional(s.string()),
      addressFamily: addressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApiSchema,
      rules: s.optional(s.array(s.lazy(() => ipamPrefixListResolverRuleRequestSchema))),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamId: "IpamId",
        description: "Description",
        addressFamily: "AddressFamily",
        rules: "Rules",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
