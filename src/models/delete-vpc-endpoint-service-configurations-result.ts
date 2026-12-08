import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemSchema, type UnsuccessfulItem } from "./unsuccessful-item.js";

export type DeleteVpcEndpointServiceConfigurationsResult = {
  /** Information about the service configurations that were not deleted, if applicable. */
  unsuccessful?: UnsuccessfulItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcEndpointServiceConfigurationsResultSchema: Schema<DeleteVpcEndpointServiceConfigurationsResult> =
  s.object<DeleteVpcEndpointServiceConfigurationsResult>(
    {
      unsuccessful: s.optional(s.array(s.lazy(() => unsuccessfulItemSchema))),
      _keysMap: {
        unsuccessful: "Unsuccessful",
      },
    },
    { additionalProperties: s.json() },
  );
