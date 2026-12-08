import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayMeteringPolicyEntryRequestSchema,
  type ActionCreateTransitGatewayMeteringPolicyEntryRequest,
} from "../models/action-create-transit-gateway-metering-policy-entry-request.js";
import {
  actionDeleteTransitGatewayMeteringPolicyEntryRequestSchema,
  type ActionDeleteTransitGatewayMeteringPolicyEntryRequest,
} from "../models/action-delete-transit-gateway-metering-policy-entry-request.js";
import {
  actionGetTransitGatewayMeteringPolicyEntriesRequestSchema,
  type ActionGetTransitGatewayMeteringPolicyEntriesRequest,
} from "../models/action-get-transit-gateway-metering-policy-entries-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayMeteringPolicyEntryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Metering Policy Entry
   *
   * @remarks
   * Creates an entry in a transit gateway metering policy to define traffic measurement rules.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayMeteringPolicyEntry(
    request: TransitGatewayMeteringPolicyEntryApi.CreateTransitGatewayMeteringPolicyEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayMeteringPolicyEntry"),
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
              schema: actionCreateTransitGatewayMeteringPolicyEntryRequestSchema,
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
   * Delete Transit Gateway Metering Policy Entry
   *
   * @remarks
   * Deletes an entry from a transit gateway metering policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayMeteringPolicyEntry(
    request: TransitGatewayMeteringPolicyEntryApi.DeleteTransitGatewayMeteringPolicyEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayMeteringPolicyEntry"),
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
              schema: actionDeleteTransitGatewayMeteringPolicyEntryRequestSchema,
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
   * Get Transit Gateway Metering Policy Entries
   *
   * @remarks
   * Retrieves the entries for a transit gateway metering policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayMeteringPolicyEntries(
    request: TransitGatewayMeteringPolicyEntryApi.GetTransitGatewayMeteringPolicyEntriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayMeteringPolicyEntries"),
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
              schema: actionGetTransitGatewayMeteringPolicyEntriesRequestSchema,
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

export namespace TransitGatewayMeteringPolicyEntryApi {
  export type CreateTransitGatewayMeteringPolicyEntryRequestParams = {
    body2: ActionCreateTransitGatewayMeteringPolicyEntryRequest;
  };

  export type DeleteTransitGatewayMeteringPolicyEntryRequestParams = {
    body2: ActionDeleteTransitGatewayMeteringPolicyEntryRequest;
  };

  export type GetTransitGatewayMeteringPolicyEntriesRequestParams = {
    body2: ActionGetTransitGatewayMeteringPolicyEntriesRequest;
  };
}
