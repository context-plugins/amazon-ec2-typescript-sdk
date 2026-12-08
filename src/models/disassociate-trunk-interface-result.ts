import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateTrunkInterfaceResult = {
  /** Is true if the request succeeds and an error otherwise. */
  return?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateTrunkInterfaceResultSchema: Schema<DisassociateTrunkInterfaceResult> =
  s.object<DisassociateTrunkInterfaceResult>(
    {
      return: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        return: "Return",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
