import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendSshPublicKeyRequest = {
  /** The ID of the EC2 instance. */
  instanceId: string;
  /** The OS user on the EC2 instance for whom the key can be used to authenticate. */
  instanceOsUser: string;
  /** The public key material. To use the public key, you must have the matching private key. */
  sshPublicKey: string;
  /** The Availability Zone in which the EC2 instance was launched. */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendSshPublicKeyRequestSchema: Schema<SendSshPublicKeyRequest> =
  s.object<SendSshPublicKeyRequest>(
    {
      instanceId: s.string(),
      instanceOsUser: s.string(),
      sshPublicKey: s.string(),
      availabilityZone: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        instanceOsUser: "InstanceOSUser",
        sshPublicKey: "SSHPublicKey",
        availabilityZone: "AvailabilityZone",
      },
    },
    { additionalProperties: s.json() },
  );
