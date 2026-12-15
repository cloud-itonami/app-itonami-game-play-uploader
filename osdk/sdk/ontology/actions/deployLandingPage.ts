import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployLandingPage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPrintable: {
      displayName: 'IsPrintable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pageSlug: {
      displayName: 'PageSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetAudience: {
      displayName: 'TargetAudience';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Publishes or updates a landing page variant for the campaign surface.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrintable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pageSlug: ActionParam.PrimitiveType<'string'>;

    readonly targetAudience: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes or updates a landing page variant for the campaign surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployLandingPage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployLandingPage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes or updates a landing page variant for the campaign surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPrintable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"string">} pageSlug
 * @param {ActionParam.PrimitiveType<"string">} targetAudience
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployLandingPage extends ActionDefinition<deployLandingPage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployLandingPage';
    description: 'Publishes or updates a landing page variant for the campaign surface.';
    displayName: 'Deploy Landing Page';
    modifiedEntities: {
      LandingPage: {
        created: true;
        modified: false;
      };
    };
    parameters: deployLandingPage.ParamsDefinition;
    rid: 'ri.action.deploy-landing-page';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-landing-page';

    signatures: deployLandingPage.Signatures;
  };
  apiName: 'deployLandingPage';
  type: 'action';
  unsanitizedApiName: 'deploy-landing-page';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployLandingPage: deployLandingPage = {
  apiName: 'deployLandingPage',
  type: 'action',
  unsanitizedApiName: 'deploy-landing-page',
  osdkMetadata: $osdkMetadata,
};
