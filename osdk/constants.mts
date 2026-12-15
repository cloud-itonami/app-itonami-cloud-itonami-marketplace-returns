export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-returns" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplacereturnsrma" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceRet" as const;
export const ONTOLOGY_DISPLAY_NAME = "Federated Marketplace Returns & RMA" as const;
export const ONTOLOGY_SUMMARY = "Ontology for automated return eligibility decisions and RMA lifecycle management in a federated marketplace, distinguishing mechanical policy application from human dispute resolution." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-returns-rma-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReturnRequest": "entityId",
  "RmaRecord": "entityId",
  "SellerPolicy": "entityId",
  "ReturnGovernorDecision": "entityId",
  "EscrowRelease": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-return-eligibility": {
    "objectType": "ReturnRequest",
    "primaryKey": "entityId"
  },
  "issue-rma": {
    "objectType": "RmaRecord",
    "primaryKey": "entityId"
  },
  "confirm-item-received": {
    "objectType": "RmaRecord",
    "primaryKey": "entityId"
  },
  "release-escrow-funds": {
    "objectType": "EscrowRelease",
    "primaryKey": "entityId"
  },
  "publish-seller-policy": {
    "objectType": "SellerPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
