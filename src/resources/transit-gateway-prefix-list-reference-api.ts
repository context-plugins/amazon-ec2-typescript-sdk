import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayPrefixListReferenceRequestSchema,
  type ActionCreateTransitGatewayPrefixListReferenceRequest,
} from "../models/action-create-transit-gateway-prefix-list-reference-request.js";
import {
  actionDeleteTransitGatewayPrefixListReferenceRequestSchema,
  type ActionDeleteTransitGatewayPrefixListReferenceRequest,
} from "../models/action-delete-transit-gateway-prefix-list-reference-request.js";
import {
  actionGetTransitGatewayPrefixListReferencesRequestSchema,
  type ActionGetTransitGatewayPrefixListReferencesRequest,
} from "../models/action-get-transit-gateway-prefix-list-references-request.js";
import {
  actionModifyTransitGatewayPrefixListReferenceRequestSchema,
  type ActionModifyTransitGatewayPrefixListReferenceRequest,
} from "../models/action-modify-transit-gateway-prefix-list-reference-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayPrefixListReferenceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Prefix List Reference
   *
   * @remarks
   * Creates a reference (route) to a prefix list in a specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayPrefixListReference(
    request: TransitGatewayPrefixListReferenceApi.CreateTransitGatewayPrefixListReferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayPrefixListReference"),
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
              schema: actionCreateTransitGatewayPrefixListReferenceRequestSchema,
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
   * Delete Transit Gateway Prefix List Reference
   *
   * @remarks
   * Deletes a reference (route) to a prefix list in a specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayPrefixListReference(
    request: TransitGatewayPrefixListReferenceApi.DeleteTransitGatewayPrefixListReferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayPrefixListReference"),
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
              schema: actionDeleteTransitGatewayPrefixListReferenceRequestSchema,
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
   * Get Transit Gateway Prefix List References
   *
   * @remarks
   * Gets information about the prefix list references in a specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayPrefixListReferences(
    request: TransitGatewayPrefixListReferenceApi.GetTransitGatewayPrefixListReferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayPrefixListReferences"),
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
              schema: actionGetTransitGatewayPrefixListReferencesRequestSchema,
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
   * Modify Transit Gateway Prefix List Reference
   *
   * @remarks
   * Modifies a reference (route) to a prefix list in a specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTransitGatewayPrefixListReference(
    request: TransitGatewayPrefixListReferenceApi.ModifyTransitGatewayPrefixListReferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTransitGatewayPrefixListReference"),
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
              schema: actionModifyTransitGatewayPrefixListReferenceRequestSchema,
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

export namespace TransitGatewayPrefixListReferenceApi {
  export type CreateTransitGatewayPrefixListReferenceRequestParams = {
    body2: ActionCreateTransitGatewayPrefixListReferenceRequest;
  };

  export type DeleteTransitGatewayPrefixListReferenceRequestParams = {
    body2: ActionDeleteTransitGatewayPrefixListReferenceRequest;
  };

  export type GetTransitGatewayPrefixListReferencesRequestParams = {
    body2: ActionGetTransitGatewayPrefixListReferencesRequest;
  };

  export type ModifyTransitGatewayPrefixListReferenceRequestParams = {
    body2: ActionModifyTransitGatewayPrefixListReferenceRequest;
  };
}
