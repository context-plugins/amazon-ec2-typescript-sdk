import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeVpcClassicLinkDnsSupportRequestSchema,
  type ActionDescribeVpcClassicLinkDnsSupportRequest,
} from "../models/action-describe-vpc-classic-link-dns-support-request.js";
import {
  actionDisableVpcClassicLinkDnsSupportRequestSchema,
  type ActionDisableVpcClassicLinkDnsSupportRequest,
} from "../models/action-disable-vpc-classic-link-dns-support-request.js";
import {
  actionEnableVpcClassicLinkDnsSupportRequestSchema,
  type ActionEnableVpcClassicLinkDnsSupportRequest,
} from "../models/action-enable-vpc-classic-link-dns-support-request.js";
import type { Servers } from "../servers.js";

export class VpcClassicLinkDnsSupport {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Vpc Classic Link Dns Support
   *
   * @remarks
   * This action is deprecated. Describes the ClassicLink DNS support status of one or more VPCs. If
   * enabled, the DNS hostname of a linked EC2-Classic instance resolves to its private IP address
   * when addressed from an instance in the VPC to which it's linked. Similarly, the DNS hostname of
   * an instance in a VPC resolves to its private IP address when addressed from a linked
   * EC2-Classic instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcClassicLinkDnsSupport(
    request: VpcClassicLinkDnsSupport.DescribeVpcClassicLinkDnsSupportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcClassicLinkDnsSupport"),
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
              schema: actionDescribeVpcClassicLinkDnsSupportRequestSchema,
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
   * Disable Vpc Classic Link Dns Support
   *
   * @remarks
   * This action is deprecated. Disables ClassicLink DNS support for a VPC. If disabled, DNS
   * hostnames resolve to public IP addresses when addressed between a linked EC2-Classic instance
   * and instances in the VPC to which it's linked. You must specify a VPC ID in the request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableVpcClassicLinkDnsSupport(
    request: VpcClassicLinkDnsSupport.DisableVpcClassicLinkDnsSupportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableVpcClassicLinkDnsSupport"),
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
              schema: actionDisableVpcClassicLinkDnsSupportRequestSchema,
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
   * Enable Vpc Classic Link Dns Support
   *
   * @remarks
   * This action is deprecated. Enables a VPC to support DNS hostname resolution for ClassicLink. If
   * enabled, the DNS hostname of a linked EC2-Classic instance resolves to its private IP address
   * when addressed from an instance in the VPC to which it's linked. Similarly, the DNS hostname of
   * an instance in a VPC resolves to its private IP address when addressed from a linked
   * EC2-Classic instance. You must specify a VPC ID in the request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableVpcClassicLinkDnsSupport(
    request: VpcClassicLinkDnsSupport.EnableVpcClassicLinkDnsSupportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableVpcClassicLinkDnsSupport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableVpcClassicLinkDnsSupportRequestSchema },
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

export namespace VpcClassicLinkDnsSupport {
  export type DescribeVpcClassicLinkDnsSupportRequestParams = {
    body2: ActionDescribeVpcClassicLinkDnsSupportRequest;
  };

  export type DisableVpcClassicLinkDnsSupportRequestParams = {
    body2: ActionDisableVpcClassicLinkDnsSupportRequest;
  };

  export type EnableVpcClassicLinkDnsSupportRequestParams = {
    body2: ActionEnableVpcClassicLinkDnsSupportRequest;
  };
}
