import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceFamilySchema, type InstanceFamily } from "./instance-family.js";

export type ActionGetDefaultCreditSpecificationRequest = {
  /** @default "GetDefaultCreditSpecification" */
  action?: "GetDefaultCreditSpecification";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The instance family. */
  instanceFamily: InstanceFamily;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetDefaultCreditSpecificationRequestSchema: Schema<ActionGetDefaultCreditSpecificationRequest> =
  s.object<ActionGetDefaultCreditSpecificationRequest>(
    {
      action: s.defaulted(s.literal("GetDefaultCreditSpecification"), "GetDefaultCreditSpecification"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceFamily: instanceFamilySchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceFamily: "InstanceFamily",
      },
    },
    { additionalProperties: s.json() },
  );
