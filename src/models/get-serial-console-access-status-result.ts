import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedByGetSerialConsoleAccessStatusResultSchema,
  type ManagedByGetSerialConsoleAccessStatusResult,
} from "./managed-by-get-serial-console-access-status-result.js";

export type GetSerialConsoleAccessStatusResult = {
  /**
   * If true, access to the EC2 serial console of all instances is enabled for your account. If
   * false, access to the EC2 serial console of all instances is disabled for your account.
   */
  serialConsoleAccessEnabled?: boolean;
  /**
   * The entity that manages access to the serial console. Possible values include: account - Access
   * is managed by the account. declarative-policy - Access is managed by a declarative policy and
   * can't be modified by the account.
   */
  managedBy?: ManagedByGetSerialConsoleAccessStatusResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSerialConsoleAccessStatusResultSchema: Schema<GetSerialConsoleAccessStatusResult> =
  s.object<GetSerialConsoleAccessStatusResult>(
    {
      serialConsoleAccessEnabled: s.optional(s.boolean()),
      managedBy: s.optional(s.lazy(() => managedByGetSerialConsoleAccessStatusResultSchema)),
      _keysMap: {
        serialConsoleAccessEnabled: "SerialConsoleAccessEnabled",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
