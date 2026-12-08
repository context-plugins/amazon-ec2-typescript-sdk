import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateTransitGatewayRouteTableRequestSchema,
  type ActionAssociateTransitGatewayRouteTableRequest,
} from "../models/action-associate-transit-gateway-route-table-request.js";
import {
  actionCreateTransitGatewayRouteTableRequestSchema,
  type ActionCreateTransitGatewayRouteTableRequest,
} from "../models/action-create-transit-gateway-route-table-request.js";
import {
  actionDeleteTransitGatewayRouteTableRequestSchema,
  type ActionDeleteTransitGatewayRouteTableRequest,
} from "../models/action-delete-transit-gateway-route-table-request.js";
import {
  actionDescribeTransitGatewayRouteTablesRequestSchema,
  type ActionDescribeTransitGatewayRouteTablesRequest,
} from "../models/action-describe-transit-gateway-route-tables-request.js";
import {
  actionDisassociateTransitGatewayRouteTableRequestSchema,
  type ActionDisassociateTransitGatewayRouteTableRequest,
} from "../models/action-disassociate-transit-gateway-route-table-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayRouteTableApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Transit Gateway Route Table
   *
   * @remarks
   * Associates the specified attachment with the specified transit gateway route table. You can
   * associate only one route table with an attachment.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateTransitGatewayRouteTable(
    request: TransitGatewayRouteTableApi.AssociateTransitGatewayRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateTransitGatewayRouteTable"),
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
              schema: actionAssociateTransitGatewayRouteTableRequestSchema,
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
   * Create Transit Gateway Route Table
   *
   * @remarks
   * Creates a route table for the specified transit gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayRouteTable(
    request: TransitGatewayRouteTableApi.CreateTransitGatewayRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTransitGatewayRouteTableRequestSchema },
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
   * Delete Transit Gateway Route Table
   *
   * @remarks
   * Deletes the specified transit gateway route table. Before you can delete a transit gateway
   * route table, you must disassociate all attachments from it by using
   * DisassociateTransitGatewayRouteTable and wait for the disassociations to complete. You can't
   * delete a transit gateway route table that is the default association route table or default
   * propagation route table for the transit gateway. To change the default route tables, use
   * ModifyTransitGateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayRouteTable(
    request: TransitGatewayRouteTableApi.DeleteTransitGatewayRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTransitGatewayRouteTableRequestSchema },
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
   * Describe Transit Gateway Route Tables
   *
   * @remarks
   * Describes one or more transit gateway route tables. By default, all transit gateway route
   * tables are described. Alternatively, you can filter the results.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayRouteTables(
    request: TransitGatewayRouteTableApi.DescribeTransitGatewayRouteTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayRouteTables"),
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
              schema: actionDescribeTransitGatewayRouteTablesRequestSchema,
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
   * Disassociate Transit Gateway Route Table
   *
   * @remarks
   * Disassociates a resource attachment from a transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateTransitGatewayRouteTable(
    request: TransitGatewayRouteTableApi.DisassociateTransitGatewayRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateTransitGatewayRouteTable"),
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
              schema: actionDisassociateTransitGatewayRouteTableRequestSchema,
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

export namespace TransitGatewayRouteTableApi {
  export type AssociateTransitGatewayRouteTableRequestParams = {
    body2: ActionAssociateTransitGatewayRouteTableRequest;
  };

  export type CreateTransitGatewayRouteTableRequestParams = {
    body2: ActionCreateTransitGatewayRouteTableRequest;
  };

  export type DeleteTransitGatewayRouteTableRequestParams = {
    body2: ActionDeleteTransitGatewayRouteTableRequest;
  };

  export type DescribeTransitGatewayRouteTablesRequestParams = {
    body2: ActionDescribeTransitGatewayRouteTablesRequest;
  };

  export type DisassociateTransitGatewayRouteTableRequestParams = {
    body2: ActionDisassociateTransitGatewayRouteTableRequest;
  };
}
