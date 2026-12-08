import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  asnAssociationAmazonElasticComputeCloudOperationsApiSchema,
  type AsnAssociationAmazonElasticComputeCloudOperationsApi,
} from "./asn-association-amazon-elastic-compute-cloud-operations-api.js";
import { stateByoipCidrSchema, type StateByoipCidr } from "./state-byoip-cidr.js";

export type ByoipCidr = {
  /** The address range, in CIDR notation. */
  cidr?: string;
  /** The description of the address range. */
  description?: string;
  /** The BYOIP CIDR associations with ASNs. */
  asnAssociations?: AsnAssociationAmazonElasticComputeCloudOperationsApi[];
  /** Upon success, contains the ID of the address pool. Otherwise, contains an error message. */
  statusMessage?: string;
  /**
   * The state of the address range. advertised: The address range is being advertised to the
   * internet by Amazon Web Services. deprovisioned: The address range is deprovisioned.
   * failed-deprovision: The request to deprovision the address range was unsuccessful. Ensure that
   * all EIPs from the range have been deallocated and try again. failed-provision: The request to
   * provision the address range was unsuccessful. pending-deprovision: You’ve submitted a request
   * to deprovision an address range and it's pending. pending-provision: You’ve submitted a request
   * to provision an address range and it's pending.
   */
  state?: StateByoipCidr;
  /**
   * If you have Local Zones enabled, you can choose a network border group for Local Zones when you
   * provision and advertise a BYOIPv4 CIDR. Choose the network border group carefully as the EIP
   * and the Amazon Web Services resource it is associated with must reside in the same network
   * border group. You can provision BYOIP address ranges to and advertise them in the following
   * Local Zone network border groups: us-east-1-dfw-2 us-west-2-lax-1 us-west-2-phx-2 You cannot
   * provision or advertise BYOIPv6 address ranges in Local Zones at this time.
   */
  networkBorderGroup?: string;
  /**
   * Specifies the advertisement method for the BYOIP CIDR. Valid values are: unicast: IP is
   * advertised from a single location (regional services like EC2) anycast: IP is advertised from
   * multiple global locations simultaneously (global services like CloudFront) For more
   * information, see Bring your own IP to CloudFront using IPAM in the Amazon VPC IPAM User Guide.
   */
  advertisementType?: string;
  /** The ID of the address pool associated with the CIDR. */
  poolId?: string;
  /** The ID of the IPAM pool associated with the CIDR. */
  ipamPoolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byoipCidrSchema: Schema<ByoipCidr> = s.object<ByoipCidr>(
  {
    cidr: s.optional(s.string()),
    description: s.optional(s.string()),
    asnAssociations: s.optional(
      s.array(s.lazy(() => asnAssociationAmazonElasticComputeCloudOperationsApiSchema)),
    ),
    statusMessage: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateByoipCidrSchema)),
    networkBorderGroup: s.optional(s.string()),
    advertisementType: s.optional(s.string()),
    poolId: s.optional(s.string()),
    ipamPoolId: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
      description: "Description",
      asnAssociations: "AsnAssociations",
      statusMessage: "StatusMessage",
      state: "State",
      networkBorderGroup: "NetworkBorderGroup",
      advertisementType: "AdvertisementType",
      poolId: "PoolId",
      ipamPoolId: "IpamPoolId",
    },
  },
  { additionalProperties: s.json() },
);
