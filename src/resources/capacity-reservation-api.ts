import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCancelCapacityReservationRequestSchema,
  type ActionCancelCapacityReservationRequest,
} from "../models/action-cancel-capacity-reservation-request.js";
import {
  actionCreateCapacityReservationBySplittingRequestSchema,
  type ActionCreateCapacityReservationBySplittingRequest,
} from "../models/action-create-capacity-reservation-by-splitting-request.js";
import {
  actionCreateCapacityReservationRequestSchema,
  type ActionCreateCapacityReservationRequest,
} from "../models/action-create-capacity-reservation-request.js";
import {
  actionDescribeCapacityReservationsRequestSchema,
  type ActionDescribeCapacityReservationsRequest,
} from "../models/action-describe-capacity-reservations-request.js";
import {
  actionModifyCapacityReservationRequestSchema,
  type ActionModifyCapacityReservationRequest,
} from "../models/action-modify-capacity-reservation-request.js";
import type { Servers } from "../servers.js";

export class CapacityReservationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Capacity Reservation
   *
   * @remarks
   * Cancels the specified Capacity Reservation, releases the reserved capacity, and changes the
   * Capacity Reservation's state to cancelled. You can cancel a Capacity Reservation that is in the
   * following states: assessing scheduled — requires a cancellation quote. Use
   * CreateCapacityReservationCancellationQuote to generate a quote, then pass the quote ID with
   * ApplyCancellationCharges set to commitment-wind-down. The cancellation charge depends on how
   * close the reservation is to its start date. active and there is no commitment duration or the
   * commitment duration has elapsed. active during the commitment duration — requires a
   * cancellation quote. Use CreateCapacityReservationCancellationQuote to generate a quote, then
   * pass the quote ID with ApplyCancellationCharges set to commitment-wind-down. The Capacity
   * Reservation transitions to cancelling while charges are applied. delayed — the commitment
   * duration is waived, so no cancellation charge applies. You can't modify or cancel a Capacity
   * Block. For more information, see Capacity Blocks for ML. Instances running in the reserved
   * capacity continue running until you stop them. Stopped instances that target the Capacity
   * Reservation can no longer l
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelCapacityReservation(
    request: CapacityReservationApi.CancelCapacityReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCancelCapacityReservationRequestSchema },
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
   * Create Capacity Reservation
   *
   * @remarks
   * Creates a new Capacity Reservation with the specified attributes. Capacity Reservations enable
   * you to reserve capacity for your Amazon EC2 instances in a specific Availability Zone for any
   * duration. You can create a Capacity Reservation at any time, and you can choose when it starts.
   * You can create a Capacity Reservation for immediate use or you can request a Capacity
   * Reservation for a future date. For more information, see Reserve compute capacity with
   * On-Demand Capacity Reservations in the Amazon EC2 User Guide. Your request to create a Capacity
   * Reservation could fail if: Amazon EC2 does not have sufficient capacity. In this case, try
   * again at a later time, try in a different Availability Zone, or request a smaller Capacity
   * Reservation. If your workload is flexible across instance types and sizes, try with different
   * instance attributes. The requested quantity exceeds your On-Demand Instance quota. In this
   * case, increase your On-Demand Instance quota for the requested instance type and try again. For
   * more information, see Amazon EC2 Service Quotas in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityReservation(
    request: CapacityReservationApi.CreateCapacityReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateCapacityReservationRequestSchema },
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
   * Create Capacity Reservation By Splitting
   *
   * @remarks
   * Create a new Capacity Reservation by splitting the capacity of the source Capacity Reservation.
   * The new Capacity Reservation will have the same attributes as the source Capacity Reservation
   * except for tags. The source Capacity Reservation must be active and owned by your Amazon Web
   * Services account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityReservationBySplitting(
    request: CapacityReservationApi.CreateCapacityReservationBySplittingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCapacityReservationBySplitting"),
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
              schema: actionCreateCapacityReservationBySplittingRequestSchema,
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

  /**
   * Describe Capacity Reservations
   *
   * @remarks
   * Describes one or more of your Capacity Reservations. The results describe only the Capacity
   * Reservations in the Amazon Web Services Region that you're currently using.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityReservations(
    request: CapacityReservationApi.DescribeCapacityReservationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeCapacityReservationsRequestSchema },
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
   * Modify Capacity Reservation
   *
   * @remarks
   * Modifies a Capacity Reservation's capacity, instance eligibility, and the conditions under
   * which it is to be released. You can't modify a Capacity Reservation's instance type, EBS
   * optimization, platform, instance store settings, Availability Zone, or tenancy. If you need to
   * modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then
   * create a new one with the required attributes. For more information, see Modify an active
   * Capacity Reservation. The allowed modifications depend on the state of the Capacity
   * Reservation: assessing or scheduled state - You can modify the tags only. pending state - You
   * can't modify the Capacity Reservation in any way. active state but still within the commitment
   * duration - You can't decrease the instance count or set an end date that is within the
   * commitment duration. All other modifications are allowed. active state with no commitment
   * duration or elapsed commitment duration - All modifications are allowed. expired, cancelled,
   * unsupported, or failed state - You can't modify the Capacity Reservation in any way. For a
   * future-dated Capacity Reservation that has not yet been delivered, pushing out the start date
   * requires a
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyCapacityReservation(
    request: CapacityReservationApi.ModifyCapacityReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyCapacityReservationRequestSchema },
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

export namespace CapacityReservationApi {
  export type CancelCapacityReservationRequestParams = {
    body2: ActionCancelCapacityReservationRequest;
  };

  export type CreateCapacityReservationRequestParams = {
    body2: ActionCreateCapacityReservationRequest;
  };

  export type CreateCapacityReservationBySplittingRequestParams = {
    body2: ActionCreateCapacityReservationBySplittingRequest;
  };

  export type DescribeCapacityReservationsRequestParams = {
    body2: ActionDescribeCapacityReservationsRequest;
  };

  export type ModifyCapacityReservationRequestParams = {
    body2: ActionModifyCapacityReservationRequest;
  };
}
