import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable encryption support for VPC Encryption Control. */
export const EncryptionSupportModifyTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type EncryptionSupportModifyTransitGatewayOptions =
  | (typeof EncryptionSupportModifyTransitGatewayOptions)[keyof typeof EncryptionSupportModifyTransitGatewayOptions]
  | (string & {});

export const encryptionSupportModifyTransitGatewayOptionsSchema: EnumSchema<EncryptionSupportModifyTransitGatewayOptions> =
  s.enumOf<EncryptionSupportModifyTransitGatewayOptions>(EncryptionSupportModifyTransitGatewayOptions);
