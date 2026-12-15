import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSellerPolicy {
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
    excludedCategories: {
      displayName: 'ExcludedCategories';
      multiplicity: false;
      nullable: true;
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
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiresOriginalPackaging: {
      displayName: 'RequiresOriginalPackaging';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    returnWindowDays: {
      displayName: 'ReturnWindowDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Publishes or updates a seller's return policy document, making it available for governor eligibility evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly excludedCategories?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiresOriginalPackaging?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly returnWindowDays: ActionParam.PrimitiveType<'integer'>;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes or updates a seller's return policy document, making it available for governor eligibility evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSellerPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSellerPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes or updates a seller's return policy document, making it available for governor eligibility evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [excludedCategories]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresOriginalPackaging]
 * @param {ActionParam.PrimitiveType<"integer">} returnWindowDays
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSellerPolicy extends ActionDefinition<publishSellerPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSellerPolicy';
    description: "Publishes or updates a seller's return policy document, making it available for governor eligibility evaluation.";
    displayName: 'Publish Seller Policy';
    modifiedEntities: {
      SellerPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSellerPolicy.ParamsDefinition;
    rid: 'ri.action.publish-seller-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-seller-policy';

    signatures: publishSellerPolicy.Signatures;
  };
  apiName: 'publishSellerPolicy';
  type: 'action';
  unsanitizedApiName: 'publish-seller-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSellerPolicy: publishSellerPolicy = {
  apiName: 'publishSellerPolicy',
  type: 'action',
  unsanitizedApiName: 'publish-seller-policy',
  osdkMetadata: $osdkMetadata,
};
