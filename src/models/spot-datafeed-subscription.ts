import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotInstanceStateFaultSchema, type SpotInstanceStateFault } from "./spot-instance-state-fault.js";
import {
  stateAmazonElasticComputeCloudSpotDatafeedSubscriptionApiSchema,
  type StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi,
} from "./state-amazon-elastic-compute-cloud-spot-datafeed-subscription-api.js";

export type SpotDatafeedSubscription = {
  /** The name of the Amazon S3 bucket where the Spot Instance data feed is located. */
  bucket?: string;
  fault?: SpotInstanceStateFault;
  /** The Amazon Web Services account ID of the account. */
  ownerId?: string;
  /** The prefix for the data feed files. */
  prefix?: string;
  /** The state of the Spot Instance data feed subscription. */
  state?: StateAmazonElasticComputeCloudSpotDatafeedSubscriptionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotDatafeedSubscriptionSchema: Schema<SpotDatafeedSubscription> =
  s.object<SpotDatafeedSubscription>(
    {
      bucket: s.optional(s.string()),
      fault: s.optional(s.lazy(() => spotInstanceStateFaultSchema)),
      ownerId: s.optional(s.string()),
      prefix: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudSpotDatafeedSubscriptionApiSchema)),
      _keysMap: {
        bucket: "Bucket",
        fault: "Fault",
        ownerId: "OwnerId",
        prefix: "Prefix",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
