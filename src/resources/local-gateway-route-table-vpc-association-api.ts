import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLocalGatewayRouteTableVpcAssociationRequestSchema,
  type ActionCreateLocalGatewayRouteTableVpcAssociationRequest,
} from "../models/action-create-local-gateway-route-table-vpc-association-request.js";
import {
  actionDeleteLocalGatewayRouteTableVpcAssociationRequestSchema,
  type ActionDeleteLocalGatewayRouteTableVpcAssociationRequest,
} from "../models/action-delete-local-gateway-route-table-vpc-association-request.js";
import {
  actionDescribeLocalGatewayRouteTableVpcAssociationsRequestSchema,
  type ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest,
} from "../models/action-describe-local-gateway-route-table-vpc-associations-request.js";
import type { Servers } from "../servers.js";

export class LocalGatewayRouteTableVpcAssociationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Local Gateway Route Table Vpc Association
   *
   * @remarks
   * Associates the specified VPC with the specified local gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocalGatewayRouteTableVpcAssociation(
    request: LocalGatewayRouteTableVpcAssociationApi.CreateLocalGatewayRouteTableVpcAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLocalGatewayRouteTableVpcAssociation"),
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
              schema: actionCreateLocalGatewayRouteTableVpcAssociationRequestSchema,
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
   * Delete Local Gateway Route Table Vpc Association
   *
   * @remarks
   * Deletes the specified association between a VPC and local gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocalGatewayRouteTableVpcAssociation(
    request: LocalGatewayRouteTableVpcAssociationApi.DeleteLocalGatewayRouteTableVpcAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLocalGatewayRouteTableVpcAssociation"),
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
              schema: actionDeleteLocalGatewayRouteTableVpcAssociationRequestSchema,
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
   * Describe Local Gateway Route Table Vpc Associations
   *
   * @remarks
   * Describes the specified associations between VPCs and local gateway route tables.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLocalGatewayRouteTableVpcAssociations(
    request: LocalGatewayRouteTableVpcAssociationApi.DescribeLocalGatewayRouteTableVpcAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLocalGatewayRouteTableVpcAssociations"),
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
              schema: actionDescribeLocalGatewayRouteTableVpcAssociationsRequestSchema,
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

export namespace LocalGatewayRouteTableVpcAssociationApi {
  export type CreateLocalGatewayRouteTableVpcAssociationRequestParams = {
    body2: ActionCreateLocalGatewayRouteTableVpcAssociationRequest;
  };

  export type DeleteLocalGatewayRouteTableVpcAssociationRequestParams = {
    body2: ActionDeleteLocalGatewayRouteTableVpcAssociationRequest;
  };

  export type DescribeLocalGatewayRouteTableVpcAssociationsRequestParams = {
    body2: ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest;
  };
}
