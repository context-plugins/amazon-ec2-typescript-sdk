import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolCidrSchema, type IpamPoolCidr } from "./ipam-pool-cidr.js";

export type DeprovisionIpamPoolCidrResult = {
  ipamPoolCidr?: IpamPoolCidr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprovisionIpamPoolCidrResultSchema: Schema<DeprovisionIpamPoolCidrResult> =
  s.object<DeprovisionIpamPoolCidrResult>(
    {
      ipamPoolCidr: s.optional(s.lazy(() => ipamPoolCidrSchema)),
      _keysMap: {
        ipamPoolCidr: "IpamPoolCidr",
      },
    },
    { additionalProperties: s.json() },
  );
