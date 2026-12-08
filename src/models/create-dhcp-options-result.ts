import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dhcpOptionsSchema, type DhcpOptions } from "./dhcp-options.js";

export type CreateDhcpOptionsResult = {
  dhcpOptions?: DhcpOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDhcpOptionsResultSchema: Schema<CreateDhcpOptionsResult> =
  s.object<CreateDhcpOptionsResult>(
    {
      dhcpOptions: s.optional(s.lazy(() => dhcpOptionsSchema)),
      _keysMap: {
        dhcpOptions: "DhcpOptions",
      },
    },
    { additionalProperties: s.json() },
  );
