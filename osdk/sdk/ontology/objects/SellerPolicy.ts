import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReturnRequest } from './ReturnRequest.js';
import type { ReturnGovernorDecision } from './ReturnGovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SellerPolicy {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'excludedCategories'
    | 'executionMode'
    | 'governanceStatus'
    | 'policyId'
    | 'publishedAt'
    | 'requiresOriginalPackaging'
    | 'returnWindowDays'
    | 'sellerId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appliedDecisions: ReturnGovernorDecision.ObjectSet;
    readonly governedReturnRequests: ReturnRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExcludedCategories'
     */
    readonly excludedCategories: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresOriginalPackaging'
     */
    readonly requiresOriginalPackaging: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnWindowDays'
     */
    readonly returnWindowDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SellerId'
     */
    readonly sellerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SellerPolicy, SellerPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SellerPolicy.Props = keyof SellerPolicy.Props,
  > = $Osdk.Instance<SellerPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SellerPolicy.Props = keyof SellerPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SellerPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SellerPolicy';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SellerPolicy.ObjectSet;
    props: SellerPolicy.Props;
    linksType: SellerPolicy.Links;
    strictProps: SellerPolicy.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SellerPolicy';
    description: "A seller's published return policy document defining eligibility windows, category exclusions, and refund conditions.";
    displayName: 'Seller Return Policy';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      appliedDecisions: $ObjectMetadata.Link<ReturnGovernorDecision, true>;
      governedReturnRequests: $ObjectMetadata.Link<ReturnRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExcludedCategories'
       */
      excludedCategories: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresOriginalPackaging'
       */
      requiresOriginalPackaging: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnWindowDays'
       */
      returnWindowDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SellerId'
       */
      sellerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SellerPolicy';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SellerPolicy = {
  type: 'object',
  apiName: 'SellerPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SellerPolicy',
  },
} satisfies SellerPolicy & { internalDoNotUseMetadata: { rid: string } } as SellerPolicy;
