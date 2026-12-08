import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PciId = {
  /** The ID of the device. */
  deviceId?: string;
  /** The ID of the vendor. */
  vendorId?: string;
  /** The ID of the subsystem. */
  subsystemId?: string;
  /** The ID of the vendor for the subsystem. */
  subsystemVendorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pciIdSchema: Schema<PciId> = s.object<PciId>(
  {
    deviceId: s.optional(s.string()),
    vendorId: s.optional(s.string()),
    subsystemId: s.optional(s.string()),
    subsystemVendorId: s.optional(s.string()),
    _keysMap: {
      deviceId: "DeviceId",
      vendorId: "VendorId",
      subsystemId: "SubsystemId",
      subsystemVendorId: "SubsystemVendorId",
    },
  },
  { additionalProperties: s.json() },
);
