<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsNetworkPerformanceMetricSubscription — operations

Accessor: `client.awsNetworkPerformanceMetricSubscription` · Source: `src/resources/aws-network-performance-metric-subscription.ts` · 3 operations · Request types: namespace `AwsNetworkPerformanceMetricSubscription`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeAwsNetworkPerformanceMetricSubscriptions

- **Signature**: `describeAwsNetworkPerformanceMetricSubscriptions(request: AwsNetworkPerformanceMetricSubscription.DescribeAwsNetworkPerformanceMetricSubscriptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAwsNetworkPerformanceMetricSubscriptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsNetworkPerformanceMetricSubscription.DescribeAwsNetworkPerformanceMetricSubscriptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRequest` | `actionDescribeAwsNetworkPerformanceMetricSubscriptionsRequestSchema` | `src/models/action-describe-aws-network-performance-metric-subscriptions-request.ts` |

### disableAwsNetworkPerformanceMetricSubscription

- **Signature**: `disableAwsNetworkPerformanceMetricSubscription(request: AwsNetworkPerformanceMetricSubscription.DisableAwsNetworkPerformanceMetricSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisableAwsNetworkPerformanceMetricSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsNetworkPerformanceMetricSubscription.DisableAwsNetworkPerformanceMetricSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest` | `actionDisableAwsNetworkPerformanceMetricSubscriptionRequestSchema` | `src/models/action-disable-aws-network-performance-metric-subscription-request.ts` |

### enableAwsNetworkPerformanceMetricSubscription

- **Signature**: `enableAwsNetworkPerformanceMetricSubscription(request: AwsNetworkPerformanceMetricSubscription.EnableAwsNetworkPerformanceMetricSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EnableAwsNetworkPerformanceMetricSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsNetworkPerformanceMetricSubscription.EnableAwsNetworkPerformanceMetricSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableAwsNetworkPerformanceMetricSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableAwsNetworkPerformanceMetricSubscriptionRequest` | `actionEnableAwsNetworkPerformanceMetricSubscriptionRequestSchema` | `src/models/action-enable-aws-network-performance-metric-subscription-request.ts` |

