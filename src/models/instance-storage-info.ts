import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskInfoSchema, type DiskInfo } from "./disk-info.js";
import { encryptionSupportSchema, type EncryptionSupport } from "./encryption-support.js";
import { nvmeSupportSchema, type NvmeSupport } from "./nvme-support.js";

export type InstanceStorageInfo = {
  /** The total size of the disks, in GB. */
  totalSizeInGb?: number;
  /** Describes the disks that are available for the instance type. */
  disks?: DiskInfo[];
  /** Indicates whether non-volatile memory express (NVMe) is supported. */
  nvmeSupport?: NvmeSupport;
  /** Indicates whether data is encrypted at rest. */
  encryptionSupport?: EncryptionSupport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStorageInfoSchema: Schema<InstanceStorageInfo> = s.object<InstanceStorageInfo>(
  {
    totalSizeInGb: s.optional(s.int()),
    disks: s.optional(s.array(s.lazy(() => diskInfoSchema))),
    nvmeSupport: s.optional(s.lazy(() => nvmeSupportSchema)),
    encryptionSupport: s.optional(s.lazy(() => encryptionSupportSchema)),
    _keysMap: {
      totalSizeInGb: "TotalSizeInGB",
      disks: "Disks",
      nvmeSupport: "NvmeSupport",
      encryptionSupport: "EncryptionSupport",
    },
  },
  { additionalProperties: s.json() },
);
