import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";

export type CreateNetworkInterfaceResult = {
  networkInterface?: NetworkInterface;
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkInterfaceResultSchema: Schema<CreateNetworkInterfaceResult> =
  s.object<CreateNetworkInterfaceResult>(
    {
      networkInterface: s.optional(s.lazy(() => networkInterfaceSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        networkInterface: "NetworkInterface",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
