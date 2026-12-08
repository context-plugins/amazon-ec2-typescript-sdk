import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dhcpConfigurationSchema, type DhcpConfiguration } from "./dhcp-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type DhcpOptions = {
  /** The ID of the Amazon Web Services account that owns the DHCP options set. */
  ownerId?: string;
  /** Any tags assigned to the DHCP options set. */
  tags?: Tag[];
  /** The ID of the set of DHCP options. */
  dhcpOptionsId?: string;
  /** The DHCP options in the set. */
  dhcpConfigurations?: DhcpConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dhcpOptionsSchema: Schema<DhcpOptions> = s.object<DhcpOptions>(
  {
    ownerId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    dhcpOptionsId: s.optional(s.string()),
    dhcpConfigurations: s.optional(s.array(s.lazy(() => dhcpConfigurationSchema))),
    _keysMap: {
      ownerId: "OwnerId",
      tags: "Tags",
      dhcpOptionsId: "DhcpOptionsId",
      dhcpConfigurations: "DhcpConfigurations",
    },
  },
  { additionalProperties: s.json() },
);
