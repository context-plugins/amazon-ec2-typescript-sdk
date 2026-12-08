import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  peeringConnectionOptionsSchema,
  type PeeringConnectionOptions,
} from "./peering-connection-options.js";

export type ModifyVpcPeeringConnectionOptionsResult = {
  accepterPeeringConnectionOptions?: PeeringConnectionOptions;
  requesterPeeringConnectionOptions?: PeeringConnectionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcPeeringConnectionOptionsResultSchema: Schema<ModifyVpcPeeringConnectionOptionsResult> =
  s.object<ModifyVpcPeeringConnectionOptionsResult>(
    {
      accepterPeeringConnectionOptions: s.optional(s.lazy(() => peeringConnectionOptionsSchema)),
      requesterPeeringConnectionOptions: s.optional(s.lazy(() => peeringConnectionOptionsSchema)),
      _keysMap: {
        accepterPeeringConnectionOptions: "AccepterPeeringConnectionOptions",
        requesterPeeringConnectionOptions: "RequesterPeeringConnectionOptions",
      },
    },
    { additionalProperties: s.json() },
  );
