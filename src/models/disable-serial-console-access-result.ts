import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableSerialConsoleAccessResult = {
  /**
   * If true, access to the EC2 serial console of all instances is enabled for your account. If
   * false, access to the EC2 serial console of all instances is disabled for your account.
   */
  serialConsoleAccessEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableSerialConsoleAccessResultSchema: Schema<DisableSerialConsoleAccessResult> =
  s.object<DisableSerialConsoleAccessResult>(
    {
      serialConsoleAccessEnabled: s.optional(s.boolean()),
      _keysMap: {
        serialConsoleAccessEnabled: "SerialConsoleAccessEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
