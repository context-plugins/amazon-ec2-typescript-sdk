import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCancelReservedInstancesListingRequestSchema,
  type ActionCancelReservedInstancesListingRequest,
} from "../models/action-cancel-reserved-instances-listing-request.js";
import {
  actionCreateReservedInstancesListingRequestSchema,
  type ActionCreateReservedInstancesListingRequest,
} from "../models/action-create-reserved-instances-listing-request.js";
import {
  actionDescribeReservedInstancesListingsRequestSchema,
  type ActionDescribeReservedInstancesListingsRequest,
} from "../models/action-describe-reserved-instances-listings-request.js";
import type { Servers } from "../servers.js";

export class ReservedInstancesListingApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Reserved Instances Listing
   *
   * @remarks
   * Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace. For more
   * information, see Sell in the Reserved Instance Marketplace in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelReservedInstancesListing(
    request: ReservedInstancesListingApi.CancelReservedInstancesListingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelReservedInstancesListing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCancelReservedInstancesListingRequestSchema },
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
   * Create Reserved Instances Listing
   *
   * @remarks
   * Creates a listing for Amazon EC2 Standard Reserved Instances to be sold in the Reserved
   * Instance Marketplace. You can submit one Standard Reserved Instance listing at a time. To get a
   * list of your Standard Reserved Instances, you can use the DescribeReservedInstances operation.
   * Only Standard Reserved Instances can be sold in the Reserved Instance Marketplace. Convertible
   * Reserved Instances cannot be sold. The Reserved Instance Marketplace matches sellers who want
   * to resell Standard Reserved Instance capacity that they no longer need with buyers who want to
   * purchase additional capacity. Reserved Instances bought and sold through the Reserved Instance
   * Marketplace work like any other Reserved Instances. To sell your Standard Reserved Instances,
   * you must first register as a seller in the Reserved Instance Marketplace. After completing the
   * registration process, you can create a Reserved Instance Marketplace listing of some or all of
   * your Standard Reserved Instances, and specify the upfront price to receive for them. Your
   * Standard Reserved Instance listings then become available for purchase. To view the details of
   * your Standard Reserved Instance listing, you can use the DescribeReserved
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReservedInstancesListing(
    request: ReservedInstancesListingApi.CreateReservedInstancesListingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateReservedInstancesListing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateReservedInstancesListingRequestSchema },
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
   * Describe Reserved Instances Listings
   *
   * @remarks
   * Describes your account's Reserved Instance listings in the Reserved Instance Marketplace. The
   * Reserved Instance Marketplace matches sellers who want to resell Reserved Instance capacity
   * that they no longer need with buyers who want to purchase additional capacity. Reserved
   * Instances bought and sold through the Reserved Instance Marketplace work like any other
   * Reserved Instances. As a seller, you choose to list some or all of your Reserved Instances, and
   * you specify the upfront price to receive for them. Your Reserved Instances are then listed in
   * the Reserved Instance Marketplace and are available for purchase. As a buyer, you specify the
   * configuration of the Reserved Instance to purchase, and the Marketplace matches what you're
   * searching for with what's available. The Marketplace first sells the lowest priced Reserved
   * Instances to you, and continues to sell available Reserved Instance listings to you until your
   * demand is met. You are charged based on the total price of all of the listings that you
   * purchase. For more information, see Sell in the Reserved Instance Marketplace in the Amazon EC2
   * User Guide. The order of the elements in the response, including those within nested struct
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReservedInstancesListings(
    request: ReservedInstancesListingApi.DescribeReservedInstancesListingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeReservedInstancesListings"),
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
              schema: actionDescribeReservedInstancesListingsRequestSchema,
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

export namespace ReservedInstancesListingApi {
  export type CancelReservedInstancesListingRequestParams = {
    body2: ActionCancelReservedInstancesListingRequest;
  };

  export type CreateReservedInstancesListingRequestParams = {
    body2: ActionCreateReservedInstancesListingRequest;
  };

  export type DescribeReservedInstancesListingsRequestParams = {
    body2: ActionDescribeReservedInstancesListingsRequest;
  };
}
