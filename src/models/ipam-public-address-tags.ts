import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPublicAddressTagSchema, type IpamPublicAddressTag } from "./ipam-public-address-tag.js";

export type IpamPublicAddressTags = {
  /** Tags for an Elastic IP address. */
  eipTags?: IpamPublicAddressTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPublicAddressTagsSchema: Schema<IpamPublicAddressTags> = s.object<IpamPublicAddressTags>(
  {
    eipTags: s.optional(s.array(s.lazy(() => ipamPublicAddressTagSchema))),
    _keysMap: {
      eipTags: "EipTags",
    },
  },
  { additionalProperties: s.json() },
);
