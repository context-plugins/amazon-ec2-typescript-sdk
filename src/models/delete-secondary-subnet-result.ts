import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secondarySubnetSchema, type SecondarySubnet } from "./secondary-subnet.js";

export type DeleteSecondarySubnetResult = {
  secondarySubnet?: SecondarySubnet;
  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a
   * client token was provided in the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSecondarySubnetResultSchema: Schema<DeleteSecondarySubnetResult> =
  s.object<DeleteSecondarySubnetResult>(
    {
      secondarySubnet: s.optional(s.lazy(() => secondarySubnetSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        secondarySubnet: "SecondarySubnet",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
