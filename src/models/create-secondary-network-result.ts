import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secondaryNetworkSchema, type SecondaryNetwork } from "./secondary-network.js";

export type CreateSecondaryNetworkResult = {
  secondaryNetwork?: SecondaryNetwork;
  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a
   * client token was provided in the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecondaryNetworkResultSchema: Schema<CreateSecondaryNetworkResult> =
  s.object<CreateSecondaryNetworkResult>(
    {
      secondaryNetwork: s.optional(s.lazy(() => secondaryNetworkSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        secondaryNetwork: "SecondaryNetwork",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
