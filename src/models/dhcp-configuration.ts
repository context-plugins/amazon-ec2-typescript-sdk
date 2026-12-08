import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type DhcpConfiguration = {
  /** The name of a DHCP option. */
  key?: string;
  /** The values for the DHCP option. */
  values?: AttributeValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dhcpConfigurationSchema: Schema<DhcpConfiguration> = s.object<DhcpConfiguration>(
  {
    key: s.optional(s.string()),
    values: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    _keysMap: {
      key: "Key",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
