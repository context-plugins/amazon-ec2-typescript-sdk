import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamResourceCidrSchema, type IpamResourceCidr } from "./ipam-resource-cidr.js";

export type ModifyIpamResourceCidrResult = {
  ipamResourceCidr?: IpamResourceCidr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpamResourceCidrResultSchema: Schema<ModifyIpamResourceCidrResult> =
  s.object<ModifyIpamResourceCidrResult>(
    {
      ipamResourceCidr: s.optional(s.lazy(() => ipamResourceCidrSchema)),
      _keysMap: {
        ipamResourceCidr: "IpamResourceCidr",
      },
    },
    { additionalProperties: s.json() },
  );
