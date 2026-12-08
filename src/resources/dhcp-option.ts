import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateDhcpOptionsRequestSchema,
  type ActionAssociateDhcpOptionsRequest,
} from "../models/action-associate-dhcp-options-request.js";
import {
  actionCreateDhcpOptionsRequestSchema,
  type ActionCreateDhcpOptionsRequest,
} from "../models/action-create-dhcp-options-request.js";
import {
  actionDeleteDhcpOptionsRequestSchema,
  type ActionDeleteDhcpOptionsRequest,
} from "../models/action-delete-dhcp-options-request.js";
import {
  actionDescribeDhcpOptionsRequestSchema,
  type ActionDescribeDhcpOptionsRequest,
} from "../models/action-describe-dhcp-options-request.js";
import type { Servers } from "../servers.js";

export class DhcpOption {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Dhcp Options
   *
   * @remarks
   * Associates a set of DHCP options (that you've previously created) with the specified VPC, or
   * associates no DHCP options with the VPC. After you associate the options with the VPC, any
   * existing instances and all new instances that you launch in that VPC use the options. You don't
   * need to restart or relaunch the instances. They automatically pick up the changes within a few
   * hours, depending on how frequently the instance renews its DHCP lease. You can explicitly renew
   * the lease using the operating system on the instance. For more information, see DHCP option
   * sets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateDhcpOptions(
    request: DhcpOption.AssociateDhcpOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateDhcpOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateDhcpOptionsRequestSchema }],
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
   * Create Dhcp Options
   *
   * @remarks
   * Creates a custom set of DHCP options. After you create a DHCP option set, you associate it with
   * a VPC. After you associate a DHCP option set with a VPC, all existing and newly launched
   * instances in the VPC use this set of DHCP options. The following are the individual DHCP
   * options you can specify. For more information, see DHCP option sets in the Amazon VPC User
   * Guide. domain-name - If you're using AmazonProvidedDNS in us-east-1, specify ec2.internal. If
   * you're using AmazonProvidedDNS in any other Region, specify region.compute.internal. Otherwise,
   * specify a custom domain name. This value is used to complete unqualified DNS hostnames. Some
   * Linux operating systems accept multiple domain names separated by spaces. However, Windows and
   * other Linux operating systems treat the value as a single domain, which results in unexpected
   * behavior. If your DHCP option set is associated with a VPC that has instances running operating
   * systems that treat the value as a single domain, specify only one domain name.
   * domain-name-servers - The IP addresses of up to four DNS servers, or AmazonProvidedDNS. To
   * specify multiple domain name servers in a single parameter, separate the IP addresses using
   * comma
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDhcpOptions(
    request: DhcpOption.CreateDhcpOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDhcpOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDhcpOptionsRequestSchema }],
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
   * Delete Dhcp Options
   *
   * @remarks
   * Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before
   * you can delete it. You can disassociate the set of DHCP options by associating either a new set
   * of options or the default set of options with the VPC.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDhcpOptions(
    request: DhcpOption.DeleteDhcpOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDhcpOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDhcpOptionsRequestSchema }],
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
   * Describe Dhcp Options
   *
   * @remarks
   * Describes your DHCP option sets. The default is to describe all your DHCP option sets.
   * Alternatively, you can specify specific DHCP option set IDs or filter the results to include
   * only the DHCP option sets that match specific criteria. For more information, see DHCP option
   * sets in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDhcpOptions(
    request: DhcpOption.DescribeDhcpOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDhcpOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeDhcpOptionsRequestSchema }],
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

export namespace DhcpOption {
  export type AssociateDhcpOptionsRequestParams = {
    body2: ActionAssociateDhcpOptionsRequest;
  };

  export type CreateDhcpOptionsRequestParams = {
    body2: ActionCreateDhcpOptionsRequest;
  };

  export type DeleteDhcpOptionsRequestParams = {
    body2: ActionDeleteDhcpOptionsRequest;
  };

  export type DescribeDhcpOptionsRequestParams = {
    body2: ActionDescribeDhcpOptionsRequest;
  };
}
