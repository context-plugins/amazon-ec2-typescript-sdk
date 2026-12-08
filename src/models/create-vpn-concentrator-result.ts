import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpnConcentratorSchema, type VpnConcentrator } from "./vpn-concentrator.js";

export type CreateVpnConcentratorResult = {
  vpnConcentrator?: VpnConcentrator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpnConcentratorResultSchema: Schema<CreateVpnConcentratorResult> =
  s.object<CreateVpnConcentratorResult>(
    {
      vpnConcentrator: s.optional(s.lazy(() => vpnConcentratorSchema)),
      _keysMap: {
        vpnConcentrator: "VpnConcentrator",
      },
    },
    { additionalProperties: s.json() },
  );
