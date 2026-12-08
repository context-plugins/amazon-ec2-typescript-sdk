import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the client connection. */
export const CodeClientVpnConnectionStatus = {
  Active: "active",
  FailedToTerminate: "failed-to-terminate",
  Terminating: "terminating",
  Terminated: "terminated",
} as const;
export type CodeClientVpnConnectionStatus =
  | (typeof CodeClientVpnConnectionStatus)[keyof typeof CodeClientVpnConnectionStatus]
  | (string & {});

export const codeClientVpnConnectionStatusSchema: EnumSchema<CodeClientVpnConnectionStatus> =
  s.enumOf<CodeClientVpnConnectionStatus>(CodeClientVpnConnectionStatus);
