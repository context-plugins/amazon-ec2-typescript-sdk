import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For elastic network interfaces, this is the status of whether or not the elastic network
 * interface is attached.
 */
export const NetworkInterfaceAttachmentStatus = {
  Available: "available",
  InUse: "in-use",
} as const;
export type NetworkInterfaceAttachmentStatus =
  | (typeof NetworkInterfaceAttachmentStatus)[keyof typeof NetworkInterfaceAttachmentStatus]
  | (string & {});

export const networkInterfaceAttachmentStatusSchema: EnumSchema<NetworkInterfaceAttachmentStatus> =
  s.enumOf<NetworkInterfaceAttachmentStatus>(NetworkInterfaceAttachmentStatus);
