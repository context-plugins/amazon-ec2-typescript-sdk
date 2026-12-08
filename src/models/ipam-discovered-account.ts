import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamDiscoveryFailureReasonSchema,
  type IpamDiscoveryFailureReason,
} from "./ipam-discovery-failure-reason.js";

export type IpamDiscoveredAccount = {
  /** The account ID. */
  accountId?: string;
  /**
   * The Amazon Web Services Region that the account information is returned from. An account can be
   * discovered in multiple regions and will have a separate discovered account for each Region.
   */
  discoveryRegion?: string;
  failureReason?: IpamDiscoveryFailureReason;
  /** The last attempted resource discovery time. */
  lastAttemptedDiscoveryTime?: Date;
  /** The last successful resource discovery time. */
  lastSuccessfulDiscoveryTime?: Date;
  /** The ID of an Organizational Unit in Amazon Web Services Organizations. */
  organizationalUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamDiscoveredAccountSchema: Schema<IpamDiscoveredAccount> = s.object<IpamDiscoveredAccount>(
  {
    accountId: s.optional(s.string()),
    discoveryRegion: s.optional(s.string()),
    failureReason: s.optional(s.lazy(() => ipamDiscoveryFailureReasonSchema)),
    lastAttemptedDiscoveryTime: s.optional(s.dateTime()),
    lastSuccessfulDiscoveryTime: s.optional(s.dateTime()),
    organizationalUnitId: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      discoveryRegion: "DiscoveryRegion",
      failureReason: "FailureReason",
      lastAttemptedDiscoveryTime: "LastAttemptedDiscoveryTime",
      lastSuccessfulDiscoveryTime: "LastSuccessfulDiscoveryTime",
      organizationalUnitId: "OrganizationalUnitId",
    },
  },
  { additionalProperties: s.json() },
);
