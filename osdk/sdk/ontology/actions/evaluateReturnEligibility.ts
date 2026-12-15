import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateReturnEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buyerId: {
      displayName: 'BuyerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reasonCode: {
      displayName: 'ReasonCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sellerId: {
      displayName: 'SellerId';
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
   * Runs the ReturnsGovernor langgraph to mechanically determine whether a return request is eligible under the seller's published policy. Only applies policy rules to undisputed facts
   */
  export interface Params {
    readonly buyerId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly reasonCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the ReturnsGovernor langgraph to mechanically determine whether a return request is eligible under the seller's published policy. Only applies policy rules to undisputed facts
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateReturnEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateReturnEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the ReturnsGovernor langgraph to mechanically determine whether a return request is eligible under the seller's published policy. Only applies policy rules to undisputed facts
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buyerId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [itemCategory]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} [reasonCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateReturnEligibility extends ActionDefinition<evaluateReturnEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateReturnEligibility';
    description: "Runs the ReturnsGovernor langgraph to mechanically determine whether a return request is eligible under the seller's published policy. Only applies policy rules to undisputed facts";
    displayName: 'Evaluate Return Eligibility';
    modifiedEntities: {
      ReturnRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateReturnEligibility.ParamsDefinition;
    rid: 'ri.action.evaluate-return-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-return-eligibility';

    signatures: evaluateReturnEligibility.Signatures;
  };
  apiName: 'evaluateReturnEligibility';
  type: 'action';
  unsanitizedApiName: 'evaluate-return-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateReturnEligibility: evaluateReturnEligibility = {
  apiName: 'evaluateReturnEligibility',
  type: 'action',
  unsanitizedApiName: 'evaluate-return-eligibility',
  osdkMetadata: $osdkMetadata,
};
