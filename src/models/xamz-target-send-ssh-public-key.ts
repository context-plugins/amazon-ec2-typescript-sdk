import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSendSshPublicKey = {
  Awsec2InstanceConnectServiceSendSshPublicKey: "AWSEC2InstanceConnectService.SendSSHPublicKey",
} as const;
export type XAmzTargetSendSshPublicKey =
  | (typeof XAmzTargetSendSshPublicKey)[keyof typeof XAmzTargetSendSshPublicKey]
  | (string & {});

export const xAmzTargetSendSshPublicKeySchema: EnumSchema<XAmzTargetSendSshPublicKey> =
  s.enumOf<XAmzTargetSendSshPublicKey>(XAmzTargetSendSshPublicKey);
