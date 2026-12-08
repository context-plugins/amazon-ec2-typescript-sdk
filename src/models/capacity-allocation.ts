import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allocationTypeSchema, type AllocationType } from "./allocation-type.js";
import {
  capacityAllocationMetadataEntrySchema,
  type CapacityAllocationMetadataEntry,
} from "./capacity-allocation-metadata-entry.js";

export type CapacityAllocation = {
  /**
   * The usage type. used indicates that the instance capacity is in use by instances that are
   * running in the Capacity Reservation.
   */
  allocationType?: AllocationType;
  /**
   * The amount of instance capacity associated with the usage. For example a value of 4 indicates
   * that instance capacity for 4 instances is currently in use.
   */
  count?: number;
  /**
   * Additional metadata associated with the capacity allocation. Each entry contains a key-value
   * pair providing context about the allocation.
   */
  allocationMetadata?: CapacityAllocationMetadataEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityAllocationSchema: Schema<CapacityAllocation> = s.object<CapacityAllocation>(
  {
    allocationType: s.optional(s.lazy(() => allocationTypeSchema)),
    count: s.optional(s.int()),
    allocationMetadata: s.optional(s.array(s.lazy(() => capacityAllocationMetadataEntrySchema))),
    _keysMap: {
      allocationType: "AllocationType",
      count: "Count",
      allocationMetadata: "AllocationMetadata",
    },
  },
  { additionalProperties: s.json() },
);
