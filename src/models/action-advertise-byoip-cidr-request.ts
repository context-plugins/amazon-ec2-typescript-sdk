import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAdvertiseByoipCidrRequest = {
  /** @default "AdvertiseByoipCidr" */
  action?: "AdvertiseByoipCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The address range, in CIDR notation. This must be the exact range that you provisioned. You
   * can't advertise only a portion of the provisioned range.
   */
  cidr: string;
  /** The public 2-byte or 4-byte ASN that you want to advertise. */
  asn?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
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

export const actionAdvertiseByoipCidrRequestSchema: Schema<ActionAdvertiseByoipCidrRequest> =
  s.object<ActionAdvertiseByoipCidrRequest>(
    {
      action: s.defaulted(s.literal("AdvertiseByoipCidr"), "AdvertiseByoipCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      cidr: s.string(),
      asn: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      networkBorderGroup: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        cidr: "Cidr",
        asn: "Asn",
        dryRun: "DryRun",
        networkBorderGroup: "NetworkBorderGroup",
      },
    },
    { additionalProperties: s.json() },
  );
