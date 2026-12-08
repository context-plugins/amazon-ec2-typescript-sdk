<!-- Generated file — do not edit; regenerated with the SDK. -->

# SpotDatafeedSubscriptionApi — operations

Accessor: `client.spotDatafeedSubscriptionApi` · Source: `src/resources/spot-datafeed-subscription-api.ts` · 3 operations · Request types: namespace `SpotDatafeedSubscriptionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSpotDatafeedSubscription

- **Signature**: `createSpotDatafeedSubscription(request: SpotDatafeedSubscriptionApi.CreateSpotDatafeedSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateSpotDatafeedSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotDatafeedSubscriptionApi.CreateSpotDatafeedSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSpotDatafeedSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSpotDatafeedSubscriptionRequest` | `actionCreateSpotDatafeedSubscriptionRequestSchema` | `src/models/action-create-spot-datafeed-subscription-request.ts` |

### deleteSpotDatafeedSubscription

- **Signature**: `deleteSpotDatafeedSubscription(request: SpotDatafeedSubscriptionApi.DeleteSpotDatafeedSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteSpotDatafeedSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotDatafeedSubscriptionApi.DeleteSpotDatafeedSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSpotDatafeedSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSpotDatafeedSubscriptionRequest` | `actionDeleteSpotDatafeedSubscriptionRequestSchema` | `src/models/action-delete-spot-datafeed-subscription-request.ts` |

### describeSpotDatafeedSubscription

- **Signature**: `describeSpotDatafeedSubscription(request: SpotDatafeedSubscriptionApi.DescribeSpotDatafeedSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeSpotDatafeedSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `SpotDatafeedSubscriptionApi.DescribeSpotDatafeedSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSpotDatafeedSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSpotDatafeedSubscriptionRequest` | `actionDescribeSpotDatafeedSubscriptionRequestSchema` | `src/models/action-describe-spot-datafeed-subscription-request.ts` |

