import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nestedVirtualizationVariantWunngxSchema,
  type NestedVirtualizationVariantWunngx,
} from "./nested-virtualization-variant-wunngx.js";

export type ActionModifyInstanceCpuOptionsRequest = {
  /** @default "ModifyInstanceCpuOptions" */
  action?: "ModifyInstanceCpuOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance to update. */
  instanceId: string;
  /** The number of CPU cores to activate for the specified instance. */
  coreCount?: number;
  /** The number of threads to run for each CPU core. */
  threadsPerCore?: number;
  /**
   * Indicates whether to enable or disable nested virtualization for the instance. When nested
   * virtualization is enabled, Virtual Secure Mode (VSM) is automatically disabled for the
   * instance.
   */
  nestedVirtualization?: NestedVirtualizationVariantWunngx;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceCpuOptionsRequestSchema: Schema<ActionModifyInstanceCpuOptionsRequest> =
  s.object<ActionModifyInstanceCpuOptionsRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceCpuOptions"), "ModifyInstanceCpuOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      coreCount: s.optional(s.int()),
      threadsPerCore: s.optional(s.int()),
      nestedVirtualization: s.optional(s.lazy(() => nestedVirtualizationVariantWunngxSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        coreCount: "CoreCount",
        threadsPerCore: "ThreadsPerCore",
        nestedVirtualization: "NestedVirtualization",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
