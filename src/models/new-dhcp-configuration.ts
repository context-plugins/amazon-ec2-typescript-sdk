import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NewDhcpConfiguration = {
  /** The name of a DHCP option. */
  key?: string;
  /** The values for the DHCP option. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newDhcpConfigurationSchema: Schema<NewDhcpConfiguration> = s.object<NewDhcpConfiguration>(
  {
    key: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      key: "Key",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
