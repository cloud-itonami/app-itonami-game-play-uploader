<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-game-play-uploader — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-game-play-uploader-v1`
- **Display Name**: Gameplay Recording Campaign Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gameplayRecordingCampaignToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gameplayRecordingCampaignToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Campaign` (PK: `entityId`) — A recruitment campaign that defines the scope, compensation rate, and target game titles for gameplay recording collection.
- `GameTitle` (PK: `entityId`) — A video game title eligible for gameplay recording under a campaign.
- `Participant` (PK: `entityId`) — An enrolled individual who has agreed to participate in a gameplay recording campaign.
- `GameplayRecording` (PK: `entityId`) — An uploaded video recording of gameplay submitted by a participant for domain-coverage dataset collection.
- `LandingPage` (PK: `entityId`) — A recruitment landing page artifact served via Cloudflare Worker, routed by age category.
- `RewardLedgerEntry` (PK: `entityId`) — A single reward disbursement entry in the campaign reward ledger, tied to approved recordings.
