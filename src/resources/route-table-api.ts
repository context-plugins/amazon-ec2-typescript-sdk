import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateRouteTableRequestSchema,
  type ActionAssociateRouteTableRequest,
} from "../models/action-associate-route-table-request.js";
import {
  actionCreateRouteTableRequestSchema,
  type ActionCreateRouteTableRequest,
} from "../models/action-create-route-table-request.js";
import {
  actionDeleteRouteTableRequestSchema,
  type ActionDeleteRouteTableRequest,
} from "../models/action-delete-route-table-request.js";
import {
  actionDescribeRouteTablesRequestSchema,
  type ActionDescribeRouteTablesRequest,
} from "../models/action-describe-route-tables-request.js";
import {
  actionDisassociateRouteTableRequestSchema,
  type ActionDisassociateRouteTableRequest,
} from "../models/action-disassociate-route-table-request.js";
import type { Servers } from "../servers.js";

export class RouteTableApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Route Table
   *
   * @remarks
   * Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to
   * your VPC with a route table in your VPC. This association causes traffic from the subnet or
   * gateway to be routed according to the routes in the route table. The action returns an
   * association ID, which you need in order to disassociate the route table later. A route table
   * can be associated with multiple subnets. For more information, see Route tables in the Amazon
   * VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateRouteTable(
    request: RouteTableApi.AssociateRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateRouteTableRequestSchema }],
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
   * Create Route Table
   *
   * @remarks
   * Creates a route table for the specified VPC. After you create a route table, you can add routes
   * and associate the table with a subnet. For more information, see Route tables in the Amazon VPC
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRouteTable(
    request: RouteTableApi.CreateRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRouteTableRequestSchema }],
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
   * Delete Route Table
   *
   * @remarks
   * Deletes the specified route table. You must disassociate the route table from any subnets
   * before you can delete it. You can't delete the main route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteTable(
    request: RouteTableApi.DeleteRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRouteTableRequestSchema }],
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
   * Describe Route Tables
   *
   * @remarks
   * Describes your route tables. The default is to describe all your route tables. Alternatively,
   * you can specify specific route table IDs or filter the results to include only the route tables
   * that match specific criteria. Each subnet in your VPC must be associated with a route table. If
   * a subnet is not explicitly associated with any route table, it is implicitly associated with
   * the main route table. This command does not return the subnet ID for implicit associations. For
   * more information, see Route tables in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRouteTables(
    request: RouteTableApi.DescribeRouteTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeRouteTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeRouteTablesRequestSchema }],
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
   * Disassociate Route Table
   *
   * @remarks
   * Disassociates a subnet or gateway from a route table. After you perform this action, the subnet
   * no longer uses the routes in the route table. Instead, it uses the routes in the VPC's main
   * route table. For more information about route tables, see Route tables in the Amazon VPC User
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
  disassociateRouteTable(
    request: RouteTableApi.DisassociateRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisassociateRouteTableRequestSchema }],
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

export namespace RouteTableApi {
  export type AssociateRouteTableRequestParams = {
    body2: ActionAssociateRouteTableRequest;
  };

  export type CreateRouteTableRequestParams = {
    body2: ActionCreateRouteTableRequest;
  };

  export type DeleteRouteTableRequestParams = {
    body2: ActionDeleteRouteTableRequest;
  };

  export type DescribeRouteTablesRequestParams = {
    body2: ActionDescribeRouteTablesRequest;
  };

  export type DisassociateRouteTableRequestParams = {
    body2: ActionDisassociateRouteTableRequest;
  };
}
