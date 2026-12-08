import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  meteredAccountTransitGatewayMeteringPolicyEntrySchema,
  type MeteredAccountTransitGatewayMeteringPolicyEntry,
} from "./metered-account-transit-gateway-metering-policy-entry.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-metering-policy-entry-api.js";
import {
  transitGatewayMeteringPolicyRuleSchema,
  type TransitGatewayMeteringPolicyRule,
} from "./transit-gateway-metering-policy-rule.js";

export type TransitGatewayMeteringPolicyEntry = {
  /** The rule number of the metering policy entry. */
  policyRuleNumber?: string;
  /** The Amazon Web Services account ID to which the metered traffic is attributed. */
  meteredAccount?: MeteredAccountTransitGatewayMeteringPolicyEntry;
  /** The state of the metering policy entry. */
  state?: StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi;
  /** The date and time when the metering policy entry was last updated. */
  updatedAt?: Date;
  /** The date and time when the metering policy entry update becomes effective. */
  updateEffectiveAt?: Date;
  meteringPolicyRule?: TransitGatewayMeteringPolicyRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMeteringPolicyEntrySchema: Schema<TransitGatewayMeteringPolicyEntry> =
  s.object<TransitGatewayMeteringPolicyEntry>(
    {
      policyRuleNumber: s.optional(s.string()),
      meteredAccount: s.optional(s.lazy(() => meteredAccountTransitGatewayMeteringPolicyEntrySchema)),
      state: s.optional(
        s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApiSchema),
      ),
      updatedAt: s.optional(s.dateTime()),
      updateEffectiveAt: s.optional(s.dateTime()),
      meteringPolicyRule: s.optional(s.lazy(() => transitGatewayMeteringPolicyRuleSchema)),
      _keysMap: {
        policyRuleNumber: "PolicyRuleNumber",
        meteredAccount: "MeteredAccount",
        state: "State",
        updatedAt: "UpdatedAt",
        updateEffectiveAt: "UpdateEffectiveAt",
        meteringPolicyRule: "MeteringPolicyRule",
      },
    },
    { additionalProperties: s.json() },
  );
