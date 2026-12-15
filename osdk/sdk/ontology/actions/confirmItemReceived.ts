import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmItemReceived {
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
   * Records the timestamp when the seller confirms physical receipt of the returned item, enabling refund processing.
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
     * Records the timestamp when the seller confirms physical receipt of the returned item, enabling refund processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmItemReceived.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmItemReceived.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the timestamp when the seller confirms physical receipt of the returned item, enabling refund processing.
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
export interface confirmItemReceived extends ActionDefinition<confirmItemReceived.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmItemReceived';
    description: 'Records the timestamp when the seller confirms physical receipt of the returned item, enabling refund processing.';
    displayName: 'Confirm Item Received';
    modifiedEntities: {
      RmaRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmItemReceived.ParamsDefinition;
    rid: 'ri.action.confirm-item-received';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-item-received';

    signatures: confirmItemReceived.Signatures;
  };
  apiName: 'confirmItemReceived';
  type: 'action';
  unsanitizedApiName: 'confirm-item-received';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmItemReceived: confirmItemReceived = {
  apiName: 'confirmItemReceived',
  type: 'action',
  unsanitizedApiName: 'confirm-item-received',
  osdkMetadata: $osdkMetadata,
};
