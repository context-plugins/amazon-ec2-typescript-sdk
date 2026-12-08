import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCancelCapacityReservationFleetsRequestSchema,
  type ActionCancelCapacityReservationFleetsRequest,
} from "../models/action-cancel-capacity-reservation-fleets-request.js";
import {
  actionCreateCapacityReservationFleetRequestSchema,
  type ActionCreateCapacityReservationFleetRequest,
} from "../models/action-create-capacity-reservation-fleet-request.js";
import {
  actionDescribeCapacityReservationFleetsRequestSchema,
  type ActionDescribeCapacityReservationFleetsRequest,
} from "../models/action-describe-capacity-reservation-fleets-request.js";
import {
  actionModifyCapacityReservationFleetRequestSchema,
  type ActionModifyCapacityReservationFleetRequest,
} from "../models/action-modify-capacity-reservation-fleet-request.js";
import type { Servers } from "../servers.js";

export class CapacityReservationFleetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Capacity Reservation Fleets
   *
   * @remarks
   * Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet,
   * the following happens: The Capacity Reservation Fleet's status changes to cancelled. The
   * individual Capacity Reservations in the Fleet are cancelled. Instances running in the Capacity
   * Reservations at the time of cancelling the Fleet continue to run in shared capacity. The Fleet
   * stops creating new Capacity Reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelCapacityReservationFleets(
    request: CapacityReservationFleetApi.CancelCapacityReservationFleetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelCapacityReservationFleets"),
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
              schema: actionCancelCapacityReservationFleetsRequestSchema,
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
   * Create Capacity Reservation Fleet
   *
   * @remarks
   * Creates a Capacity Reservation Fleet. For more information, see Create a Capacity Reservation
   * Fleet in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityReservationFleet(
    request: CapacityReservationFleetApi.CreateCapacityReservationFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCapacityReservationFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateCapacityReservationFleetRequestSchema },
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
   * Describe Capacity Reservation Fleets
   *
   * @remarks
   * Describes one or more Capacity Reservation Fleets.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityReservationFleets(
    request: CapacityReservationFleetApi.DescribeCapacityReservationFleetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservationFleets"),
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
              schema: actionDescribeCapacityReservationFleetsRequestSchema,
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
   * Modify Capacity Reservation Fleet
   *
   * @remarks
   * Modifies a Capacity Reservation Fleet. When you modify the total target capacity of a Capacity
   * Reservation Fleet, the Fleet automatically creates new Capacity Reservations, or modifies or
   * cancels existing Capacity Reservations in the Fleet to meet the new total target capacity. When
   * you modify the end date for the Fleet, the end dates for all of the individual Capacity
   * Reservations in the Fleet are updated accordingly.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyCapacityReservationFleet(
    request: CapacityReservationFleetApi.ModifyCapacityReservationFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyCapacityReservationFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyCapacityReservationFleetRequestSchema },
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

export namespace CapacityReservationFleetApi {
  export type CancelCapacityReservationFleetsRequestParams = {
    body2: ActionCancelCapacityReservationFleetsRequest;
  };

  export type CreateCapacityReservationFleetRequestParams = {
    body2: ActionCreateCapacityReservationFleetRequest;
  };

  export type DescribeCapacityReservationFleetsRequestParams = {
    body2: ActionDescribeCapacityReservationFleetsRequest;
  };

  export type ModifyCapacityReservationFleetRequestParams = {
    body2: ActionModifyCapacityReservationFleetRequest;
  };
}
