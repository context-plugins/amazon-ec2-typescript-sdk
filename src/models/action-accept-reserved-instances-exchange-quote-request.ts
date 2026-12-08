import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetConfigurationRequestSchema,
  type TargetConfigurationRequest,
} from "./target-configuration-request.js";

export type ActionAcceptReservedInstancesExchangeQuoteRequest = {
  /** @default "AcceptReservedInstancesExchangeQuote" */
  action?: "AcceptReservedInstancesExchangeQuote";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IDs of the Convertible Reserved Instances to exchange for another Convertible Reserved
   * Instance of the same or higher value.
   */
  reservedInstanceIds: string[];
  /**
   * The configuration of the target Convertible Reserved Instance to exchange for your current
   * Convertible Reserved Instances.
   */
  targetConfigurations?: TargetConfigurationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAcceptReservedInstancesExchangeQuoteRequestSchema: Schema<ActionAcceptReservedInstancesExchangeQuoteRequest> =
  s.object<ActionAcceptReservedInstancesExchangeQuoteRequest>(
    {
      action: s.defaulted(
        s.literal("AcceptReservedInstancesExchangeQuote"),
        "AcceptReservedInstancesExchangeQuote",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      reservedInstanceIds: s.array(s.string()),
      targetConfigurations: s.optional(s.array(s.lazy(() => targetConfigurationRequestSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        reservedInstanceIds: "ReservedInstanceIds",
        targetConfigurations: "TargetConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
