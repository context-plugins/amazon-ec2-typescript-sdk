import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unsuccessfulItemSchema, type UnsuccessfulItem } from "./unsuccessful-item.js";

export type DeleteVpcEndpointConnectionNotificationsResult = {
  /** Information about the notifications that could not be deleted successfully. */
  unsuccessful?: UnsuccessfulItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcEndpointConnectionNotificationsResultSchema: Schema<DeleteVpcEndpointConnectionNotificationsResult> =
  s.object<DeleteVpcEndpointConnectionNotificationsResult>(
    {
      unsuccessful: s.optional(s.array(s.lazy(() => unsuccessfulItemSchema))),
      _keysMap: {
        unsuccessful: "Unsuccessful",
      },
    },
    { additionalProperties: s.json() },
  );
