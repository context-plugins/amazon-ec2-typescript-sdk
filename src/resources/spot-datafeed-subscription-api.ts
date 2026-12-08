import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSpotDatafeedSubscriptionRequestSchema,
  type ActionCreateSpotDatafeedSubscriptionRequest,
} from "../models/action-create-spot-datafeed-subscription-request.js";
import {
  actionDeleteSpotDatafeedSubscriptionRequestSchema,
  type ActionDeleteSpotDatafeedSubscriptionRequest,
} from "../models/action-delete-spot-datafeed-subscription-request.js";
import {
  actionDescribeSpotDatafeedSubscriptionRequestSchema,
  type ActionDescribeSpotDatafeedSubscriptionRequest,
} from "../models/action-describe-spot-datafeed-subscription-request.js";
import type { Servers } from "../servers.js";

export class SpotDatafeedSubscriptionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Spot Datafeed Subscription
   *
   * @remarks
   * Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can
   * create one data feed per Amazon Web Services account. For more information, see Spot Instance
   * data feed in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSpotDatafeedSubscription(
    request: SpotDatafeedSubscriptionApi.CreateSpotDatafeedSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSpotDatafeedSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateSpotDatafeedSubscriptionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Spot Datafeed Subscription
   *
   * @remarks
   * Deletes the data feed for Spot Instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSpotDatafeedSubscription(
    request: SpotDatafeedSubscriptionApi.DeleteSpotDatafeedSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSpotDatafeedSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteSpotDatafeedSubscriptionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Spot Datafeed Subscription
   *
   * @remarks
   * Describes the data feed for Spot Instances. For more information, see Spot Instance data feed
   * in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpotDatafeedSubscription(
    request: SpotDatafeedSubscriptionApi.DescribeSpotDatafeedSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSpotDatafeedSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeSpotDatafeedSubscriptionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace SpotDatafeedSubscriptionApi {
  export type CreateSpotDatafeedSubscriptionRequestParams = {
    body2: ActionCreateSpotDatafeedSubscriptionRequest;
  };

  export type DeleteSpotDatafeedSubscriptionRequestParams = {
    body2: ActionDeleteSpotDatafeedSubscriptionRequest;
  };

  export type DescribeSpotDatafeedSubscriptionRequestParams = {
    body2: ActionDescribeSpotDatafeedSubscriptionRequest;
  };
}
