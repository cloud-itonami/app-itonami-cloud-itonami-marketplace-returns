import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-returns under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReturnRequest = defineObject({
  apiName: "ReturnRequest",
  displayName: "Return Request",
  pluralDisplayName: "Return Requests",
  description: "A buyer-initiated request to return a delivered item under the seller's published policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderId: str(),
    buyerId: str(),
    sellerId: str(),
    requestedAt: ts(),
    reasonCode: str(),
    itemCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRmaRecord = defineObject({
  apiName: "RmaRecord",
  displayName: "RMA Record",
  pluralDisplayName: "RMA Records",
  description: "A Return Merchandise Authorization issued after a return request is approved, tracking the physical return and refund lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rmaNumber: str(),
    returnRequestId: str(),
    issuedAt: ts(),
    shippingLabelIssued: bool(),
    itemReceivedAt: ts(),
    refundAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerPolicy = defineObject({
  apiName: "SellerPolicy",
  displayName: "Seller Return Policy",
  pluralDisplayName: "Seller Return Policys",
  description: "A seller's published return policy document defining eligibility windows, category exclusions, and refund conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    sellerId: str(),
    returnWindowDays: int(),
    excludedCategories: str(),
    requiresOriginalPackaging: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReturnGovernorDecision = defineObject({
  apiName: "ReturnGovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit record of the ReturnsGovernor's eligibility decision on a return request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    returnRequestId: str(),
    decisionTimestamp: ts(),
    eligibilityResult: bool(),
    policyVersionUsed: str(),
    evaluationTrace: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEscrowRelease = defineObject({
  apiName: "EscrowRelease",
  displayName: "Escrow Release",
  pluralDisplayName: "Escrow Releases",
  description: "A record of escrow fund release tied to a completed return, moving funds to the refunded state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseId: str(),
    rmaRecordId: str(),
    releasedAt: ts(),
    releaseAmount: dbl(),
    targetState: str(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReturnRequestHasRma = defineLink({
  apiName: "returnRequestHasRma",
  one: {
    object: objReturnRequest,
    metadata: {
      apiName: "rmaRecords",
      displayName: "rmaRecords",
      pluralDisplayName: "rmaRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRmaRecord,
    metadata: {
      apiName: "returnRequest",
      displayName: "returnRequest",
      pluralDisplayName: "returnRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSellerPolicyGovernsReturn = defineLink({
  apiName: "sellerPolicyGovernsReturn",
  one: {
    object: objSellerPolicy,
    metadata: {
      apiName: "governedReturnRequests",
      displayName: "governedReturnRequests",
      pluralDisplayName: "governedReturnRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnRequest,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReturnRequestEvaluatedByGovernor = defineLink({
  apiName: "returnRequestEvaluatedByGovernor",
  one: {
    object: objReturnRequest,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnGovernorDecision,
    metadata: {
      apiName: "evaluatedRequest",
      displayName: "evaluatedRequest",
      pluralDisplayName: "evaluatedRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRmaRecordTriggersEscrowRelease = defineLink({
  apiName: "rmaRecordTriggersEscrowRelease",
  one: {
    object: objRmaRecord,
    metadata: {
      apiName: "escrowReleases",
      displayName: "escrowReleases",
      pluralDisplayName: "escrowReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEscrowRelease,
    metadata: {
      apiName: "triggeringRma",
      displayName: "triggeringRma",
      pluralDisplayName: "triggeringRma",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSellerPolicyAppliesToSeller = defineLink({
  apiName: "sellerPolicyAppliesToSeller",
  one: {
    object: objSellerPolicy,
    metadata: {
      apiName: "appliedDecisions",
      displayName: "appliedDecisions",
      pluralDisplayName: "appliedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnGovernorDecision,
    metadata: {
      apiName: "applyingPolicy",
      displayName: "applyingPolicy",
      pluralDisplayName: "applyingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluateReturnEligibility = defineCreateObjectAction({
  objectType: objReturnRequest,
  apiName: "evaluate-return-eligibility",
  displayName: "Evaluate Return Eligibility",
  description: "Runs the ReturnsGovernor langgraph to mechanically determine whether a return request is eligible under the seller's published policy. Only applies policy rules to undisputed facts",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    buyerId: reqStr(),
    sellerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRma = defineCreateObjectAction({
  objectType: objRmaRecord,
  apiName: "issue-rma",
  displayName: "Issue RMA",
  description: "Creates an RMA record and generates a prepaid return shipping label for an approved return request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rmaNumber: reqStr(),
    returnRequestId: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmItemReceived = defineCreateObjectAction({
  objectType: objRmaRecord,
  apiName: "confirm-item-received",
  displayName: "Confirm Item Received",
  description: "Records the timestamp when the seller confirms physical receipt of the returned item, enabling refund processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rmaNumber: reqStr(),
    returnRequestId: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseEscrowFunds = defineCreateObjectAction({
  objectType: objEscrowRelease,
  apiName: "release-escrow-funds",
  displayName: "Release Escrow Funds",
  description: "Initiates the escrow fund release to the refunded state upon confirmed return receipt and refund approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseId: reqStr(),
    rmaRecordId: reqStr(),
    releasedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSellerPolicy = defineCreateObjectAction({
  objectType: objSellerPolicy,
  apiName: "publish-seller-policy",
  displayName: "Publish Seller Policy",
  description: "Publishes or updates a seller's return policy document, making it available for governor eligibility evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    sellerId: reqStr(),
    returnWindowDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
