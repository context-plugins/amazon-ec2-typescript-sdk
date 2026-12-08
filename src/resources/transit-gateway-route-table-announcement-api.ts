import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayRouteTableAnnouncementRequestSchema,
  type ActionCreateTransitGatewayRouteTableAnnouncementRequest,
} from "../models/action-create-transit-gateway-route-table-announcement-request.js";
import {
  actionDeleteTransitGatewayRouteTableAnnouncementRequestSchema,
  type ActionDeleteTransitGatewayRouteTableAnnouncementRequest,
} from "../models/action-delete-transit-gateway-route-table-announcement-request.js";
import {
  actionDescribeTransitGatewayRouteTableAnnouncementsRequestSchema,
  type ActionDescribeTransitGatewayRouteTableAnnouncementsRequest,
} from "../models/action-describe-transit-gateway-route-table-announcements-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayRouteTableAnnouncementApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Route Table Announcement
   *
   * @remarks
   * Advertises a new transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayRouteTableAnnouncement(
    request: TransitGatewayRouteTableAnnouncementApi.CreateTransitGatewayRouteTableAnnouncementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayRouteTableAnnouncement"),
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
              schema: actionCreateTransitGatewayRouteTableAnnouncementRequestSchema,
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
   * Delete Transit Gateway Route Table Announcement
   *
   * @remarks
   * Advertises to the transit gateway that a transit gateway route table is deleted.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayRouteTableAnnouncement(
    request: TransitGatewayRouteTableAnnouncementApi.DeleteTransitGatewayRouteTableAnnouncementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayRouteTableAnnouncement"),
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
              schema: actionDeleteTransitGatewayRouteTableAnnouncementRequestSchema,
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
   * Describe Transit Gateway Route Table Announcements
   *
   * @remarks
   * Describes one or more transit gateway route table advertisements.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayRouteTableAnnouncements(
    request: TransitGatewayRouteTableAnnouncementApi.DescribeTransitGatewayRouteTableAnnouncementsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayRouteTableAnnouncements"),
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
              schema: actionDescribeTransitGatewayRouteTableAnnouncementsRequestSchema,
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

export namespace TransitGatewayRouteTableAnnouncementApi {
  export type CreateTransitGatewayRouteTableAnnouncementRequestParams = {
    body2: ActionCreateTransitGatewayRouteTableAnnouncementRequest;
  };

  export type DeleteTransitGatewayRouteTableAnnouncementRequestParams = {
    body2: ActionDeleteTransitGatewayRouteTableAnnouncementRequest;
  };

  export type DescribeTransitGatewayRouteTableAnnouncementsRequestParams = {
    body2: ActionDescribeTransitGatewayRouteTableAnnouncementsRequest;
  };
}
