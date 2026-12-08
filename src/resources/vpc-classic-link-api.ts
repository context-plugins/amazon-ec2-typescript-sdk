import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeVpcClassicLinkRequestSchema,
  type ActionDescribeVpcClassicLinkRequest,
} from "../models/action-describe-vpc-classic-link-request.js";
import {
  actionDisableVpcClassicLinkRequestSchema,
  type ActionDisableVpcClassicLinkRequest,
} from "../models/action-disable-vpc-classic-link-request.js";
import {
  actionEnableVpcClassicLinkRequestSchema,
  type ActionEnableVpcClassicLinkRequest,
} from "../models/action-enable-vpc-classic-link-request.js";
import type { Servers } from "../servers.js";

export class VpcClassicLinkApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Vpc Classic Link
   *
   * @remarks
   * This action is deprecated. Describes the ClassicLink status of the specified VPCs.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcClassicLink(
    request: VpcClassicLinkApi.DescribeVpcClassicLinkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcClassicLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVpcClassicLinkRequestSchema }],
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
   * Disable Vpc Classic Link
   *
   * @remarks
   * This action is deprecated. Disables ClassicLink for a VPC. You cannot disable ClassicLink for a
   * VPC that has EC2-Classic instances linked to it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableVpcClassicLink(
    request: VpcClassicLinkApi.DisableVpcClassicLinkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableVpcClassicLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableVpcClassicLinkRequestSchema }],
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
   * Enable Vpc Classic Link
   *
   * @remarks
   * This action is deprecated. Enables a VPC for ClassicLink. You can then link EC2-Classic
   * instances to your ClassicLink-enabled VPC to allow communication over private IP addresses. You
   * cannot enable your VPC for ClassicLink if any of your VPC route tables have existing routes for
   * address ranges within the 10.0.0.0/8 IP address range, excluding local routes for VPCs in the
   * 10.0.0.0/16 and 10.1.0.0/16 IP address ranges.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableVpcClassicLink(
    request: VpcClassicLinkApi.EnableVpcClassicLinkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableVpcClassicLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableVpcClassicLinkRequestSchema }],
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

export namespace VpcClassicLinkApi {
  export type DescribeVpcClassicLinkRequestParams = {
    body2: ActionDescribeVpcClassicLinkRequest;
  };

  export type DisableVpcClassicLinkRequestParams = {
    body2: ActionDisableVpcClassicLinkRequest;
  };

  export type EnableVpcClassicLinkRequestParams = {
    body2: ActionEnableVpcClassicLinkRequest;
  };
}
