<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrafficMirrorFilterRuleApi — operations

Accessor: `client.trafficMirrorFilterRuleApi` · Source: `src/resources/traffic-mirror-filter-rule-api.ts` · 4 operations · Request types: namespace `TrafficMirrorFilterRuleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrafficMirrorFilterRule

- **Signature**: `createTrafficMirrorFilterRule(request: TrafficMirrorFilterRuleApi.CreateTrafficMirrorFilterRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateTrafficMirrorFilterRule`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterRuleApi.CreateTrafficMirrorFilterRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTrafficMirrorFilterRuleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTrafficMirrorFilterRuleRequest` | `actionCreateTrafficMirrorFilterRuleRequestSchema` | `src/models/action-create-traffic-mirror-filter-rule-request.ts` |

### deleteTrafficMirrorFilterRule

- **Signature**: `deleteTrafficMirrorFilterRule(request: TrafficMirrorFilterRuleApi.DeleteTrafficMirrorFilterRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteTrafficMirrorFilterRule`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterRuleApi.DeleteTrafficMirrorFilterRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTrafficMirrorFilterRuleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTrafficMirrorFilterRuleRequest` | `actionDeleteTrafficMirrorFilterRuleRequestSchema` | `src/models/action-delete-traffic-mirror-filter-rule-request.ts` |

### describeTrafficMirrorFilterRules

- **Signature**: `describeTrafficMirrorFilterRules(request: TrafficMirrorFilterRuleApi.DescribeTrafficMirrorFilterRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeTrafficMirrorFilterRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterRuleApi.DescribeTrafficMirrorFilterRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrafficMirrorFilterRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrafficMirrorFilterRulesRequest` | `actionDescribeTrafficMirrorFilterRulesRequestSchema` | `src/models/action-describe-traffic-mirror-filter-rules-request.ts` |

### modifyTrafficMirrorFilterRule

- **Signature**: `modifyTrafficMirrorFilterRule(request: TrafficMirrorFilterRuleApi.ModifyTrafficMirrorFilterRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyTrafficMirrorFilterRule`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TrafficMirrorFilterRuleApi.ModifyTrafficMirrorFilterRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTrafficMirrorFilterRuleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTrafficMirrorFilterRuleRequest` | `actionModifyTrafficMirrorFilterRuleRequestSchema` | `src/models/action-modify-traffic-mirror-filter-rule-request.ts` |

