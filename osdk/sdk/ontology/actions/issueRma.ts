import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueRma {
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    itemReceivedAt: {
      displayName: 'ItemReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    refundAmount: {
      displayName: 'RefundAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    returnRequestId: {
      displayName: 'ReturnRequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rmaNumber: {
      displayName: 'RmaNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingLabelIssued: {
      displayName: 'ShippingLabelIssued';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates an RMA record and generates a prepaid return shipping label for an approved return request.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly itemReceivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly refundAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly returnRequestId: ActionParam.PrimitiveType<'string'>;

    readonly rmaNumber: ActionParam.PrimitiveType<'string'>;

    readonly shippingLabelIssued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an RMA record and generates a prepaid return shipping label for an approved return request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueRma.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueRma.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an RMA record and generates a prepaid return shipping label for an approved return request.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [itemReceivedAt]
 * @param {ActionParam.PrimitiveType<"double">} [refundAmount]
 * @param {ActionParam.PrimitiveType<"string">} returnRequestId
 * @param {ActionParam.PrimitiveType<"string">} rmaNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [shippingLabelIssued]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueRma extends ActionDefinition<issueRma.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueRma';
    description: 'Creates an RMA record and generates a prepaid return shipping label for an approved return request.';
    displayName: 'Issue RMA';
    modifiedEntities: {
      RmaRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueRma.ParamsDefinition;
    rid: 'ri.action.issue-rma';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-rma';

    signatures: issueRma.Signatures;
  };
  apiName: 'issueRma';
  type: 'action';
  unsanitizedApiName: 'issue-rma';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueRma: issueRma = {
  apiName: 'issueRma',
  type: 'action',
  unsanitizedApiName: 'issue-rma',
  osdkMetadata: $osdkMetadata,
};
