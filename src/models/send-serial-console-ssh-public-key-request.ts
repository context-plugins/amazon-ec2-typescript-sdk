import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendSerialConsoleSshPublicKeyRequest = {
  /** The ID of the EC2 instance. */
  instanceId: string;
  /** The serial port of the EC2 instance. Currently only port 0 is supported. Default: 0 */
  serialPort?: number;
  /**
   * The public key material. To use the public key, you must have the matching private key. For
   * information about the supported key formats and lengths, see Requirements for key pairs in the
   * Amazon EC2 User Guide.
   */
  sshPublicKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendSerialConsoleSshPublicKeyRequestSchema: Schema<SendSerialConsoleSshPublicKeyRequest> =
  s.object<SendSerialConsoleSshPublicKeyRequest>(
    {
      instanceId: s.string(),
      serialPort: s.optional(s.int()),
      sshPublicKey: s.string(),
      _keysMap: {
        instanceId: "InstanceId",
        serialPort: "SerialPort",
        sshPublicKey: "SSHPublicKey",
      },
    },
    { additionalProperties: s.json() },
  );
