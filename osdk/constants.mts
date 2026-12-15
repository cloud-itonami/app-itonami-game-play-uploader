export const REPO_FULL_NAME = "cloud-itonami/app-itonami-game-play-uploader" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-game-play-uploader-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gameplayrecordingcampaign" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGamePlayUploader" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gameplay Recording Campaign Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a recruitment surface where participants play games they own, upload gameplay recordings, and receive Amazon gift card rewards at ¥100/hour." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gameplay-recording-campaign-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Campaign": "entityId",
  "Participant": "entityId",
  "GameTitle": "entityId",
  "GameplayRecording": "entityId",
  "RewardLedgerEntry": "entityId",
  "LandingPage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enroll-participant": {
    "objectType": "Participant",
    "primaryKey": "entityId"
  },
  "submit-gameplay-recording": {
    "objectType": "GameplayRecording",
    "primaryKey": "entityId"
  },
  "approve-recording": {
    "objectType": "GameplayRecording",
    "primaryKey": "entityId"
  },
  "issue-reward": {
    "objectType": "RewardLedgerEntry",
    "primaryKey": "entityId"
  },
  "deploy-landing-page": {
    "objectType": "LandingPage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
