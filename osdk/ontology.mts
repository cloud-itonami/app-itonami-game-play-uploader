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
  description: "Common governed interface for cloud-itonami/app-itonami-game-play-uploader under ADR-2608130100 and ADR-0093.",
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

export const objCampaign = defineObject({
  apiName: "Campaign",
  displayName: "Campaign",
  pluralDisplayName: "Campaigns",
  description: "A recruitment campaign that solicits gameplay recordings from participants in exchange for gift card rewards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    hourlyRateYen: int(),
    rewardCurrency: str(),
    isActive: bool(),
    launchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipant = defineObject({
  apiName: "Participant",
  displayName: "Participant",
  pluralDisplayName: "Participants",
  description: "An individual who has enrolled in the campaign and is authorized to submit gameplay recordings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    ageCategory: str(),
    enrolledAt: ts(),
    totalHoursRecorded: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameTitle = defineObject({
  apiName: "GameTitle",
  displayName: "Game Title",
  pluralDisplayName: "Game Titles",
  description: "A specific video game title that participants are asked to play and record for the campaign dataset.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gameName: str(),
    platform: str(),
    genre: str(),
    isOwnedByParticipant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameplayRecording = defineObject({
  apiName: "GameplayRecording",
  displayName: "Gameplay Recording",
  pluralDisplayName: "Gameplay Recordings",
  description: "A video recording of gameplay submitted by a participant as raw material for the domain-coverage dataset.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    uploadTimestamp: ts(),
    durationMinutes: int(),
    fileSizeBytes: int(),
    isApproved: bool(),
    storageUri: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardLedgerEntry = defineObject({
  apiName: "RewardLedgerEntry",
  displayName: "Reward Ledger Entry",
  pluralDisplayName: "Reward Ledger Entrys",
  description: "A single entry in the reward ledger tracking compensation owed to a participant for approved gameplay recordings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amountYen: int(),
    issuedAt: ts(),
    isPaidOut: bool(),
    giftCardCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandingPage = defineObject({
  apiName: "LandingPage",
  displayName: "Landing Page",
  pluralDisplayName: "Landing Pages",
  description: "A public-facing HTML landing page served by the Cloudflare Worker to recruit participants or present campaign information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageSlug: str(),
    isPrintable: bool(),
    targetAudience: str(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasParticipant = defineLink({
  apiName: "campaignHasParticipant",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "participantRecords",
      displayName: "participantRecords",
      pluralDisplayName: "participantRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipant,
    metadata: {
      apiName: "campaignRecord",
      displayName: "campaignRecord",
      pluralDisplayName: "campaignRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantSubmittedRecording = defineLink({
  apiName: "participantSubmittedRecording",
  one: {
    object: objParticipant,
    metadata: {
      apiName: "submittedRecordings",
      displayName: "submittedRecordings",
      pluralDisplayName: "submittedRecordings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameplayRecording,
    metadata: {
      apiName: "submittingParticipant",
      displayName: "submittingParticipant",
      pluralDisplayName: "submittingParticipant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordingCoversGameTitle = defineLink({
  apiName: "recordingCoversGameTitle",
  one: {
    object: objGameplayRecording,
    metadata: {
      apiName: "coveredGameTitles",
      displayName: "coveredGameTitles",
      pluralDisplayName: "coveredGameTitles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameTitle,
    metadata: {
      apiName: "coveringRecording",
      displayName: "coveringRecording",
      pluralDisplayName: "coveringRecording",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantEarnsRewardEntry = defineLink({
  apiName: "participantEarnsRewardEntry",
  one: {
    object: objParticipant,
    metadata: {
      apiName: "rewardEntries",
      displayName: "rewardEntries",
      pluralDisplayName: "rewardEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardLedgerEntry,
    metadata: {
      apiName: "earningParticipant",
      displayName: "earningParticipant",
      pluralDisplayName: "earningParticipant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignServesLandingPage = defineLink({
  apiName: "campaignServesLandingPage",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "landingPages",
      displayName: "landingPages",
      pluralDisplayName: "landingPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandingPage,
    metadata: {
      apiName: "servingCampaign",
      displayName: "servingCampaign",
      pluralDisplayName: "servingCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEnrollParticipant = defineCreateObjectAction({
  objectType: objParticipant,
  apiName: "enroll-participant",
  displayName: "Enroll Participant",
  description: "Registers a new individual as a participant in the gameplay recording campaign.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    ageCategory: reqStr(),
    enrolledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGameplayRecording = defineCreateObjectAction({
  objectType: objGameplayRecording,
  apiName: "submit-gameplay-recording",
  displayName: "Submit Gameplay Recording",
  description: "Uploads a gameplay video recording and associates it with the submitting participant and game title.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    uploadTimestamp: reqTs(),
    durationMinutes: reqInt(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRecording = defineCreateObjectAction({
  objectType: objGameplayRecording,
  apiName: "approve-recording",
  displayName: "Approve Recording",
  description: "Marks a submitted gameplay recording as approved after quality review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    uploadTimestamp: reqTs(),
    durationMinutes: reqInt(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueReward = defineCreateObjectAction({
  objectType: objRewardLedgerEntry,
  apiName: "issue-reward",
  displayName: "Issue Reward",
  description: "Creates a reward ledger entry for a participant based on approved recording hours.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amountYen: reqInt(),
    issuedAt: reqTs(),
    isPaidOut: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployLandingPage = defineCreateObjectAction({
  objectType: objLandingPage,
  apiName: "deploy-landing-page",
  displayName: "Deploy Landing Page",
  description: "Publishes or updates a landing page variant for the campaign surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageSlug: reqStr(),
    isPrintable: reqBool(),
    targetAudience: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
