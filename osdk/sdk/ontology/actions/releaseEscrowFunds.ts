import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseEscrowFunds {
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseAmount: {
      displayName: 'ReleaseAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rmaRecordId: {
      displayName: 'RmaRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetState: {
      displayName: 'TargetState';
      multiplicity: false;
      nullable: true;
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
   * Initiates the escrow fund release to the refunded state upon confirmed return receipt and refund approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly releasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly rmaRecordId: ActionParam.PrimitiveType<'string'>;

    readonly targetState?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the escrow fund release to the refunded state upon confirmed return receipt and refund approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseEscrowFunds.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseEscrowFunds.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the escrow fund release to the refunded state upon confirmed return receipt and refund approval.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"double">} [releaseAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} releasedAt
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"string">} rmaRecordId
 * @param {ActionParam.PrimitiveType<"string">} [targetState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseEscrowFunds extends ActionDefinition<releaseEscrowFunds.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseEscrowFunds';
    description: 'Initiates the escrow fund release to the refunded state upon confirmed return receipt and refund approval.';
    displayName: 'Release Escrow Funds';
    modifiedEntities: {
      EscrowRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseEscrowFunds.ParamsDefinition;
    rid: 'ri.action.release-escrow-funds';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-escrow-funds';

    signatures: releaseEscrowFunds.Signatures;
  };
  apiName: 'releaseEscrowFunds';
  type: 'action';
  unsanitizedApiName: 'release-escrow-funds';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseEscrowFunds: releaseEscrowFunds = {
  apiName: 'releaseEscrowFunds',
  type: 'action',
  unsanitizedApiName: 'release-escrow-funds',
  osdkMetadata: $osdkMetadata,
};
