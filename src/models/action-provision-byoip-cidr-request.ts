import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cidrAuthorizationContextSchema,
  type CidrAuthorizationContext,
} from "./cidr-authorization-context.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionProvisionByoipCidrRequest = {
  /** @default "ProvisionByoipCidr" */
  action?: "ProvisionByoipCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The public IPv4 or IPv6 address range, in CIDR notation. The most specific IPv4 prefix that you
   * can specify is /24. The most specific IPv6 address range that you can bring is /48 for CIDRs
   * that are publicly advertisable and /56 for CIDRs that are not publicly advertisable. The
   * address range cannot overlap with another address range that you've brought to this or another
   * Region.
   */
  cidr: string;
  cidrAuthorizationContext?: CidrAuthorizationContext;
  /**
   * (IPv6 only) Indicate whether the address range will be publicly advertised to the internet.
   * Default: true
   */
  publiclyAdvertisable?: boolean;
  /** A description for the address range and the address pool. */
  description?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply to the address pool. */
  poolTagSpecifications?: TagSpecification[];
  /** Reserved. */
  multiRegion?: boolean;
  /**
   * If you have Local Zones enabled, you can choose a network border group for Local Zones when you
   * provision and advertise a BYOIPv4 CIDR. Choose the network border group carefully as the EIP
   * and the Amazon Web Services resource it is associated with must reside in the same network
   * border group. You can provision BYOIP address ranges to and advertise them in the following
   * Local Zone network border groups: us-east-1-dfw-2 us-west-2-lax-1 us-west-2-phx-2 You cannot
   * provision or advertise BYOIPv6 address ranges in Local Zones at this time.
   */
  networkBorderGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionProvisionByoipCidrRequestSchema: Schema<ActionProvisionByoipCidrRequest> =
  s.object<ActionProvisionByoipCidrRequest>(
    {
      action: s.defaulted(s.literal("ProvisionByoipCidr"), "ProvisionByoipCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      cidr: s.string(),
      cidrAuthorizationContext: s.optional(s.lazy(() => cidrAuthorizationContextSchema)),
      publiclyAdvertisable: s.optional(s.boolean()),
      description: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      poolTagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      multiRegion: s.optional(s.boolean()),
      networkBorderGroup: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        cidr: "Cidr",
        cidrAuthorizationContext: "CidrAuthorizationContext",
        publiclyAdvertisable: "PubliclyAdvertisable",
        description: "Description",
        dryRun: "DryRun",
        poolTagSpecifications: "PoolTagSpecifications",
        multiRegion: "MultiRegion",
        networkBorderGroup: "NetworkBorderGroup",
      },
    },
    { additionalProperties: s.json() },
  );
