import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamCidrAuthorizationContextSchema,
  type IpamCidrAuthorizationContext,
} from "./ipam-cidr-authorization-context.js";
import { verificationMethodSchema, type VerificationMethod } from "./verification-method.js";

export type ActionProvisionIpamPoolCidrRequest = {
  /** @default "ProvisionIpamPoolCidr" */
  action?: "ProvisionIpamPoolCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM pool to which you want to assign a CIDR. */
  ipamPoolId: string;
  /**
   * The CIDR you want to assign to the IPAM pool. Either "NetmaskLength" or "Cidr" is required.
   * This value will be null if you specify "NetmaskLength" and will be filled in during the
   * provisioning process.
   */
  cidr?: string;
  cidrAuthorizationContext?: IpamCidrAuthorizationContext;
  /**
   * The netmask length of the CIDR you'd like to provision to a pool. Can be used for provisioning
   * Amazon-provided IPv6 CIDRs to top-level pools and for provisioning CIDRs to pools with source
   * pools. Cannot be used to provision BYOIP CIDRs to top-level pools. Either "NetmaskLength" or
   * "Cidr" is required.
   */
  netmaskLength?: number;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * The method for verifying control of a public IP address range. Defaults to remarks-x509 if not
   * specified. This option only applies to IPv4 and IPv6 pools in the public scope.
   */
  verificationMethod?: VerificationMethod;
  /** Verification token ID. This option only applies to IPv4 and IPv6 pools in the public scope. */
  ipamExternalResourceVerificationTokenId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionProvisionIpamPoolCidrRequestSchema: Schema<ActionProvisionIpamPoolCidrRequest> =
  s.object<ActionProvisionIpamPoolCidrRequest>(
    {
      action: s.defaulted(s.literal("ProvisionIpamPoolCidr"), "ProvisionIpamPoolCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      cidr: s.optional(s.string()),
      cidrAuthorizationContext: s.optional(s.lazy(() => ipamCidrAuthorizationContextSchema)),
      netmaskLength: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      verificationMethod: s.optional(s.lazy(() => verificationMethodSchema)),
      ipamExternalResourceVerificationTokenId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        cidr: "Cidr",
        cidrAuthorizationContext: "CidrAuthorizationContext",
        netmaskLength: "NetmaskLength",
        clientToken: "ClientToken",
        verificationMethod: "VerificationMethod",
        ipamExternalResourceVerificationTokenId: "IpamExternalResourceVerificationTokenId",
      },
    },
    { additionalProperties: s.json() },
  );
