import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nestedVirtualizationModifyInstanceCpuOptionsResultSchema,
  type NestedVirtualizationModifyInstanceCpuOptionsResult,
} from "./nested-virtualization-modify-instance-cpu-options-result.js";

export type ModifyInstanceCpuOptionsResult = {
  /** The ID of the instance that was updated. */
  instanceId?: string;
  /** The number of CPU cores that are running for the specified instance after the update. */
  coreCount?: number;
  /**
   * The number of threads that are running per CPU core for the specified instance after the
   * update.
   */
  threadsPerCore?: number;
  /** Indicates whether nested virtualization has been enabled or disabled. */
  nestedVirtualization?: NestedVirtualizationModifyInstanceCpuOptionsResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceCpuOptionsResultSchema: Schema<ModifyInstanceCpuOptionsResult> =
  s.object<ModifyInstanceCpuOptionsResult>(
    {
      instanceId: s.optional(s.string()),
      coreCount: s.optional(s.int()),
      threadsPerCore: s.optional(s.int()),
      nestedVirtualization: s.optional(
        s.lazy(() => nestedVirtualizationModifyInstanceCpuOptionsResultSchema),
      ),
      _keysMap: {
        instanceId: "InstanceId",
        coreCount: "CoreCount",
        threadsPerCore: "ThreadsPerCore",
        nestedVirtualization: "NestedVirtualization",
      },
    },
    { additionalProperties: s.json() },
  );
