import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema,
  type ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
} from "../models/action-create-local-gateway-route-table-virtual-interface-group-association-request.js";
import {
  actionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema,
  type ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest,
} from "../models/action-delete-local-gateway-route-table-virtual-interface-group-association-request.js";
import {
  actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestSchema,
  type ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest,
} from "../models/action-describe-local-gateway-route-table-virtual-interface-group-associations-request.js";
import type { Servers } from "../servers.js";

export class LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Local Gateway Route Table Virtual Interface Group Association
   *
   * @remarks
   * Creates a local gateway route table virtual interface group association.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    request: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/?Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation",
        ),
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
              schema: actionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema,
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
   * Delete Local Gateway Route Table Virtual Interface Group Association
   *
   * @remarks
   * Deletes a local gateway route table virtual interface group association.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    request: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/?Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation",
        ),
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
              schema: actionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema,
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
   * Describe Local Gateway Route Table Virtual Interface Group Associations
   *
   * @remarks
   * Describes the associations between virtual interface groups and local gateway route tables.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(
    request: LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi.DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/?Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations",
        ),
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
              schema: actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestSchema,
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

export namespace LocalGatewayRouteTableVirtualInterfaceGroupAssociationApi {
  export type CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams = {
    body2: ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest;
  };

  export type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestParams = {
    body2: ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest;
  };

  export type DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequestParams = {
    body2: ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest;
  };
}
