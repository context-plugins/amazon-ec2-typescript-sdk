import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeAvailabilityZonesRequestSchema,
  type ActionDescribeAvailabilityZonesRequest,
} from "../models/action-describe-availability-zones-request.js";
import {
  actionDescribeRegionsRequestSchema,
  type ActionDescribeRegionsRequest,
} from "../models/action-describe-regions-request.js";
import type { Servers } from "../servers.js";

export class Regions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Availability Zones
   *
   * @remarks
   * Describes the Availability Zones, Local Zones, and Wavelength Zones that are available to you.
   * For more information about Availability Zones, Local Zones, and Wavelength Zones, see Regions
   * and zones in the Amazon EC2 User Guide. The order of the elements in the response, including
   * those within nested structures, might vary. Applications should not assume the elements appear
   * in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAvailabilityZones2(
    request: Regions.DescribeAvailabilityZones2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAvailabilityZones"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAvailabilityZonesRequestSchema },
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
   * Describe Regions
   *
   * @remarks
   * Describes the Regions that are enabled for your account, or all Regions. For a list of the
   * Regions supported by Amazon EC2, see Amazon EC2 service endpoints. For information about
   * enabling and disabling Regions for your account, see Specify which Amazon Web Services Regions
   * your account can use in the Amazon Web Services Account Management Reference Guide. The order
   * of the elements in the response, including those within nested structures, might vary.
   * Applications should not assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRegions(
    request: Regions.DescribeRegionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeRegions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeRegionsRequestSchema }],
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

export namespace Regions {
  export type DescribeAvailabilityZones2Request = {
    body2: ActionDescribeAvailabilityZonesRequest;
  };

  export type DescribeRegionsRequestParams = {
    body2: ActionDescribeRegionsRequest;
  };
}
