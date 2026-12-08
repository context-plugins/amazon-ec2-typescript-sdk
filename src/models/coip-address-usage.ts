import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoipAddressUsage = {
  /** The allocation ID of the address. */
  allocationId?: string;
  /** The Amazon Web Services account ID. */
  awsAccountId?: string;
  /** The Amazon Web Services service. */
  awsService?: string;
  /** The customer-owned IP address. */
  coIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coipAddressUsageSchema: Schema<CoipAddressUsage> = s.object<CoipAddressUsage>(
  {
    allocationId: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    awsService: s.optional(s.string()),
    coIp: s.optional(s.string()),
    _keysMap: {
      allocationId: "AllocationId",
      awsAccountId: "AwsAccountId",
      awsService: "AwsService",
      coIp: "CoIp",
    },
  },
  { additionalProperties: s.json() },
);
