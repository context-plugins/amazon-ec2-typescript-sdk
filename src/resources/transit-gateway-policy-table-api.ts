import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateTransitGatewayPolicyTableRequestSchema,
  type ActionAssociateTransitGatewayPolicyTableRequest,
} from "../models/action-associate-transit-gateway-policy-table-request.js";
import {
  actionCreateTransitGatewayPolicyTableRequestSchema,
  type ActionCreateTransitGatewayPolicyTableRequest,
} from "../models/action-create-transit-gateway-policy-table-request.js";
import {
  actionDeleteTransitGatewayPolicyTableRequestSchema,
  type ActionDeleteTransitGatewayPolicyTableRequest,
} from "../models/action-delete-transit-gateway-policy-table-request.js";
import {
  actionDescribeTransitGatewayPolicyTablesRequestSchema,
  type ActionDescribeTransitGatewayPolicyTablesRequest,
} from "../models/action-describe-transit-gateway-policy-tables-request.js";
import {
  actionDisassociateTransitGatewayPolicyTableRequestSchema,
  type ActionDisassociateTransitGatewayPolicyTableRequest,
} from "../models/action-disassociate-transit-gateway-policy-table-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayPolicyTableApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Transit Gateway Policy Table
   *
   * @remarks
   * Associates the specified transit gateway attachment with a transit gateway policy table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateTransitGatewayPolicyTable(
    request: TransitGatewayPolicyTableApi.AssociateTransitGatewayPolicyTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateTransitGatewayPolicyTable"),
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
              schema: actionAssociateTransitGatewayPolicyTableRequestSchema,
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
   * Create Transit Gateway Policy Table
   *
   * @remarks
   * Creates a transit gateway policy table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayPolicyTable(
    request: TransitGatewayPolicyTableApi.CreateTransitGatewayPolicyTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayPolicyTable"),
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
              schema: actionCreateTransitGatewayPolicyTableRequestSchema,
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
   * Delete Transit Gateway Policy Table
   *
   * @remarks
   * Deletes the specified transit gateway policy table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayPolicyTable(
    request: TransitGatewayPolicyTableApi.DeleteTransitGatewayPolicyTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayPolicyTable"),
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
              schema: actionDeleteTransitGatewayPolicyTableRequestSchema,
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
   * Describe Transit Gateway Policy Tables
   *
   * @remarks
   * Describes one or more transit gateway route policy tables.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayPolicyTables(
    request: TransitGatewayPolicyTableApi.DescribeTransitGatewayPolicyTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayPolicyTables"),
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
              schema: actionDescribeTransitGatewayPolicyTablesRequestSchema,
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
   * Disassociate Transit Gateway Policy Table
   *
   * @remarks
   * Removes the association between an an attachment and a policy table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateTransitGatewayPolicyTable(
    request: TransitGatewayPolicyTableApi.DisassociateTransitGatewayPolicyTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateTransitGatewayPolicyTable"),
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
              schema: actionDisassociateTransitGatewayPolicyTableRequestSchema,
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

export namespace TransitGatewayPolicyTableApi {
  export type AssociateTransitGatewayPolicyTableRequestParams = {
    body2: ActionAssociateTransitGatewayPolicyTableRequest;
  };

  export type CreateTransitGatewayPolicyTableRequestParams = {
    body2: ActionCreateTransitGatewayPolicyTableRequest;
  };

  export type DeleteTransitGatewayPolicyTableRequestParams = {
    body2: ActionDeleteTransitGatewayPolicyTableRequest;
  };

  export type DescribeTransitGatewayPolicyTablesRequestParams = {
    body2: ActionDescribeTransitGatewayPolicyTablesRequest;
  };

  export type DisassociateTransitGatewayPolicyTableRequestParams = {
    body2: ActionDisassociateTransitGatewayPolicyTableRequest;
  };
}
