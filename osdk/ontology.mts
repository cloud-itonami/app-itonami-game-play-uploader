import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCampaign = defineObject({
  apiName: "Campaign",
  displayName: "Campaign",
  pluralDisplayName: "Campaigns",
  description: "A recruitment campaign that defines the scope, compensation rate, and target game titles for gameplay recording collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    hourlyRateYen: dbl(),
    status: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameTitle = defineObject({
  apiName: "GameTitle",
  displayName: "Game Title",
  pluralDisplayName: "Game Titles",
  description: "A video game title eligible for gameplay recording under a campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleName: str(),
    platform: str(),
    genre: str(),
    minRecordingMinutes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipant = defineObject({
  apiName: "Participant",
  displayName: "Participant",
  pluralDisplayName: "Participants",
  description: "An enrolled individual who has agreed to participate in a gameplay recording campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    enrollmentDate: ts(),
    ageCategory: str(),
    consentGiven: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameplayRecording = defineObject({
  apiName: "GameplayRecording",
  displayName: "Gameplay Recording",
  pluralDisplayName: "Gameplay Recordings",
  description: "An uploaded video recording of gameplay submitted by a participant for domain-coverage dataset collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordingUrl: str(),
    durationMinutes: int(),
    submittedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandingPage = defineObject({
  apiName: "LandingPage",
  displayName: "Landing Page",
  pluralDisplayName: "Landing Pages",
  description: "A recruitment landing page artifact served via Cloudflare Worker, routed by age category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pagePath: str(),
    ageCategory: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardLedgerEntry = defineObject({
  apiName: "RewardLedgerEntry",
  displayName: "Reward Ledger Entry",
  pluralDisplayName: "Reward Ledger Entrys",
  description: "A single reward disbursement entry in the campaign reward ledger, tied to approved recordings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amountYen: dbl(),
    issuedAt: ts(),
    paymentMethod: str(),
    isSettled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasGameTitle = defineLink({
  apiName: "campaignHasGameTitle",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "gameTitles",
      displayName: "gameTitles",
      pluralDisplayName: "gameTitles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameTitle,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantEnrolledInCampaign = defineLink({
  apiName: "participantEnrolledInCampaign",
  one: {
    object: objParticipant,
    metadata: {
      apiName: "campaigns",
      displayName: "campaigns",
      pluralDisplayName: "campaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaign,
    metadata: {
      apiName: "participants",
      displayName: "participants",
      pluralDisplayName: "participants",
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
      apiName: "recordings",
      displayName: "recordings",
      pluralDisplayName: "recordings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameplayRecording,
    metadata: {
      apiName: "participant",
      displayName: "participant",
      pluralDisplayName: "participant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordingLinkedToReward = defineLink({
  apiName: "recordingLinkedToReward",
  one: {
    object: objGameplayRecording,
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
      apiName: "recording",
      displayName: "recording",
      pluralDisplayName: "recording",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignDeploysLandingPage = defineLink({
  apiName: "campaignDeploysLandingPage",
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
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "gameplayRecordingCampaignToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gameplayRecordingCampaignGovernedRecords",
      displayName: "gameplayRecordingCampaignGovernedRecords",
      pluralDisplayName: "gameplayRecordingCampaignGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaign,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "gameplayRecordingCampaignToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gameplayRecordingCampaignDomainItems",
      displayName: "gameplayRecordingCampaignDomainItems",
      pluralDisplayName: "gameplayRecordingCampaignDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnrollParticipant = defineCreateObjectAction({
  objectType: objParticipant,
  apiName: "enroll-participant",
  displayName: "Enroll Participant",
  description: "Enroll a new participant into a campaign, recording consent and age category for landing page routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    enrollmentDate: reqTs(),
    ageCategory: reqStr(),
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
  description: "Record a gameplay recording submission, computing the validation digest and linking to the participant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordingUrl: reqStr(),
    durationMinutes: reqInt(),
    submittedAt: reqTs(),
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
  description: "Validate and approve a gameplay recording, transitioning it from pending to approved status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordingUrl: reqStr(),
    durationMinutes: reqInt(),
    submittedAt: reqTs(),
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
  description: "Issue a reward ledger entry against an approved recording at the campaign's hourly rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amountYen: reqDbl(),
    issuedAt: reqTs(),
    paymentMethod: reqStr(),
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
  description: "Deploy a landing page artifact to the Cloudflare Worker surface, updating deployment metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pagePath: reqStr(),
    ageCategory: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
