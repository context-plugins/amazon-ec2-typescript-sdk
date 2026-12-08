import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceCreditSpecificationRequestSchema,
  type InstanceCreditSpecificationRequest,
} from "./instance-credit-specification-request.js";

export type ModifyInstanceCreditSpecificationRequest = {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /** Information about the credit option for CPU usage. */
  instanceCreditSpecifications: InstanceCreditSpecificationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceCreditSpecificationRequestSchema: Schema<ModifyInstanceCreditSpecificationRequest> =
  s.object<ModifyInstanceCreditSpecificationRequest>(
    {
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      instanceCreditSpecifications: s.array(s.lazy(() => instanceCreditSpecificationRequestSchema)),
      _keysMap: {
        dryRun: "DryRun",
        clientToken: "ClientToken",
        instanceCreditSpecifications: "InstanceCreditSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
