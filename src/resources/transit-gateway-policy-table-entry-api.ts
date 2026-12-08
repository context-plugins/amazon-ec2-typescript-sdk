import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayPolicyTableEntryRequestSchema,
  type ActionCreateTransitGatewayPolicyTableEntryRequest,
} from "../models/action-create-transit-gateway-policy-table-entry-request.js";
import {
  actionDeleteTransitGatewayPolicyTableEntryRequestSchema,
  type ActionDeleteTransitGatewayPolicyTableEntryRequest,
} from "../models/action-delete-transit-gateway-policy-table-entry-request.js";
import {
  actionGetTransitGatewayPolicyTableEntriesRequestSchema,
  type ActionGetTransitGatewayPolicyTableEntriesRequest,
} from "../models/action-get-transit-gateway-policy-table-entries-request.js";
import {
  actionModifyTransitGatewayPolicyTableEntryRequestSchema,
  type ActionModifyTransitGatewayPolicyTableEntryRequest,
} from "../models/action-modify-transit-gateway-policy-table-entry-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayPolicyTableEntryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Policy Table Entry
   *
   * @remarks
   * Creates an entry in a transit gateway policy table to route matching traffic to a specified
   * route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayPolicyTableEntry(
    request: TransitGatewayPolicyTableEntryApi.CreateTransitGatewayPolicyTableEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayPolicyTableEntry"),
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
              schema: actionCreateTransitGatewayPolicyTableEntryRequestSchema,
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
   * Delete Transit Gateway Policy Table Entry
   *
   * @remarks
   * Deletes the specified transit gateway policy table entry.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayPolicyTableEntry(
    request: TransitGatewayPolicyTableEntryApi.DeleteTransitGatewayPolicyTableEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayPolicyTableEntry"),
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
              schema: actionDeleteTransitGatewayPolicyTableEntryRequestSchema,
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
   * Get Transit Gateway Policy Table Entries
   *
   * @remarks
   * Returns a list of transit gateway policy table entries.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayPolicyTableEntries(
    request: TransitGatewayPolicyTableEntryApi.GetTransitGatewayPolicyTableEntriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayPolicyTableEntries"),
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
              schema: actionGetTransitGatewayPolicyTableEntriesRequestSchema,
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
   * Modify Transit Gateway Policy Table Entry
   *
   * @remarks
   * Modifies the specified transit gateway policy table entry.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTransitGatewayPolicyTableEntry(
    request: TransitGatewayPolicyTableEntryApi.ModifyTransitGatewayPolicyTableEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTransitGatewayPolicyTableEntry"),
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
              schema: actionModifyTransitGatewayPolicyTableEntryRequestSchema,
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

export namespace TransitGatewayPolicyTableEntryApi {
  export type CreateTransitGatewayPolicyTableEntryRequestParams = {
    body2: ActionCreateTransitGatewayPolicyTableEntryRequest;
  };

  export type DeleteTransitGatewayPolicyTableEntryRequestParams = {
    body2: ActionDeleteTransitGatewayPolicyTableEntryRequest;
  };

  export type GetTransitGatewayPolicyTableEntriesRequestParams = {
    body2: ActionGetTransitGatewayPolicyTableEntriesRequest;
  };

  export type ModifyTransitGatewayPolicyTableEntryRequestParams = {
    body2: ActionModifyTransitGatewayPolicyTableEntryRequest;
  };
}
