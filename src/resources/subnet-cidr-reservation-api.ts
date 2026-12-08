import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSubnetCidrReservationRequestSchema,
  type ActionCreateSubnetCidrReservationRequest,
} from "../models/action-create-subnet-cidr-reservation-request.js";
import {
  actionDeleteSubnetCidrReservationRequestSchema,
  type ActionDeleteSubnetCidrReservationRequest,
} from "../models/action-delete-subnet-cidr-reservation-request.js";
import {
  actionGetSubnetCidrReservationsRequestSchema,
  type ActionGetSubnetCidrReservationsRequest,
} from "../models/action-get-subnet-cidr-reservations-request.js";
import type { Servers } from "../servers.js";

export class SubnetCidrReservationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subnet Cidr Reservation
   *
   * @remarks
   * Creates a subnet CIDR reservation. For more information, see Subnet CIDR reservations in the
   * Amazon VPC User Guide and Manage prefixes for your network interfaces in the Amazon EC2 User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubnetCidrReservation(
    request: SubnetCidrReservationApi.CreateSubnetCidrReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSubnetCidrReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateSubnetCidrReservationRequestSchema },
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
   * Delete Subnet Cidr Reservation
   *
   * @remarks
   * Deletes a subnet CIDR reservation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubnetCidrReservation(
    request: SubnetCidrReservationApi.DeleteSubnetCidrReservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSubnetCidrReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteSubnetCidrReservationRequestSchema },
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
   * Get Subnet Cidr Reservations
   *
   * @remarks
   * Gets information about the subnet CIDR reservations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubnetCidrReservations(
    request: SubnetCidrReservationApi.GetSubnetCidrReservationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSubnetCidrReservations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetSubnetCidrReservationsRequestSchema },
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

export namespace SubnetCidrReservationApi {
  export type CreateSubnetCidrReservationRequestParams = {
    body2: ActionCreateSubnetCidrReservationRequest;
  };

  export type DeleteSubnetCidrReservationRequestParams = {
    body2: ActionDeleteSubnetCidrReservationRequest;
  };

  export type GetSubnetCidrReservationsRequestParams = {
    body2: ActionGetSubnetCidrReservationsRequest;
  };
}
