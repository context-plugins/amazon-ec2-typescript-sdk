import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyVerifiedAccessEndpointPortRangeSchema,
  type ModifyVerifiedAccessEndpointPortRange,
} from "./modify-verified-access-endpoint-port-range.js";

export type ModifyVerifiedAccessEndpointCidrOptions = {
  /** The port ranges. */
  portRanges?: ModifyVerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointCidrOptionsSchema: Schema<ModifyVerifiedAccessEndpointCidrOptions> =
  s.object<ModifyVerifiedAccessEndpointCidrOptions>(
    {
      portRanges: s.optional(s.array(s.lazy(() => modifyVerifiedAccessEndpointPortRangeSchema))),
      _keysMap: {
        portRanges: "PortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
