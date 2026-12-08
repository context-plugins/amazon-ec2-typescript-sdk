import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemSchema, type UnsuccessfulItem } from "./unsuccessful-item.js";

export type AcceptVpcEndpointConnectionsResult = {
  /** Information about the interface endpoints that were not accepted, if applicable. */
  unsuccessful?: UnsuccessfulItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptVpcEndpointConnectionsResultSchema: Schema<AcceptVpcEndpointConnectionsResult> =
  s.object<AcceptVpcEndpointConnectionsResult>(
    {
      unsuccessful: s.optional(s.array(s.lazy(() => unsuccessfulItemSchema))),
      _keysMap: {
        unsuccessful: "Unsuccessful",
      },
    },
    { additionalProperties: s.json() },
  );
