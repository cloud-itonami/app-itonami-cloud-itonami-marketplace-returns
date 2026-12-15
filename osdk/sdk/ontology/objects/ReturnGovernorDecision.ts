import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReturnRequest } from './ReturnRequest.js';
import type { SellerPolicy } from './SellerPolicy.js';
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

export namespace ReturnGovernorDecision {
  export type PropertyKeys =
    | 'createdAt'
    | 'decisionId'
    | 'decisionTimestamp'
    | 'egressPermitted'
    | 'eligibilityResult'
    | 'entityId'
    | 'evaluationTrace'
    | 'executionMode'
    | 'governanceStatus'
    | 'policyVersionUsed'
    | 'returnRequestId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applyingPolicy: $SingleLinkAccessor<SellerPolicy>;
    readonly evaluatedRequest: $SingleLinkAccessor<ReturnRequest>;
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
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionTimestamp'
     */
    readonly decisionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibilityResult'
     */
    readonly eligibilityResult: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EvaluationTrace'
     */
    readonly evaluationTrace: $PropType['string'] | undefined;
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
     *   display name: 'PolicyVersionUsed'
     */
    readonly policyVersionUsed: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnRequestId'
     */
    readonly returnRequestId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ReturnGovernorDecision, ReturnGovernorDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReturnGovernorDecision.Props = keyof ReturnGovernorDecision.Props,
  > = $Osdk.Instance<ReturnGovernorDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReturnGovernorDecision.Props = keyof ReturnGovernorDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReturnGovernorDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReturnGovernorDecision';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReturnGovernorDecision.ObjectSet;
    props: ReturnGovernorDecision.Props;
    linksType: ReturnGovernorDecision.Links;
    strictProps: ReturnGovernorDecision.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ReturnGovernorDecision';
    description: "An immutable audit record of the ReturnsGovernor's eligibility decision on a return request.";
    displayName: 'Governor Decision';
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
      applyingPolicy: $ObjectMetadata.Link<SellerPolicy, false>;
      evaluatedRequest: $ObjectMetadata.Link<ReturnRequest, false>;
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
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionTimestamp'
       */
      decisionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibilityResult'
       */
      eligibilityResult: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationTrace'
       */
      evaluationTrace: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PolicyVersionUsed'
       */
      policyVersionUsed: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnRequestId'
       */
      returnRequestId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ReturnGovernorDecision';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReturnGovernorDecision = {
  type: 'object',
  apiName: 'ReturnGovernorDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReturnGovernorDecision',
  },
} satisfies ReturnGovernorDecision & { internalDoNotUseMetadata: { rid: string } } as ReturnGovernorDecision;
