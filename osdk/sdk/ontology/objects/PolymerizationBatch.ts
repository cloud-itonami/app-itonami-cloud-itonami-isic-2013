import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReactorMaintenanceRecord } from './ReactorMaintenanceRecord.js';
import type { SafetyConcernFlag } from './SafetyConcernFlag.js';
import type { ResinShipmentOrder } from './ResinShipmentOrder.js';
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

export namespace PolymerizationBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flagId'
    | 'governanceStatus'
    | 'loggedAt'
    | 'offSpecRate'
    | 'polymerGrade'
    | 'shipmentId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightKg';

  export interface Links {
    readonly reactorMaintenanceRecords: ReactorMaintenanceRecord.ObjectSet;
    readonly resinShipmentOrders: $SingleLinkAccessor<ResinShipmentOrder>;
    readonly safetyConcernFlags: $SingleLinkAccessor<SafetyConcernFlag>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagId'
     */
    readonly flagId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoggedAt'
     */
    readonly loggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OffSpecRate'
     */
    readonly offSpecRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolymerGrade'
     */
    readonly polymerGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentId'
     */
    readonly shipmentId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WeightKg'
     */
    readonly weightKg: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PolymerizationBatch, PolymerizationBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PolymerizationBatch.Props = keyof PolymerizationBatch.Props,
  > = $Osdk.Instance<PolymerizationBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PolymerizationBatch.Props = keyof PolymerizationBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PolymerizationBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PolymerizationBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PolymerizationBatch.ObjectSet;
    props: PolymerizationBatch.Props;
    linksType: PolymerizationBatch.Links;
    strictProps: PolymerizationBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'PolymerizationBatch';
    description: 'A single production batch of resin or synthetic rubber logged during polymerization or compounding.';
    displayName: 'Polymerization Batch';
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
      reactorMaintenanceRecords: $ObjectMetadata.Link<ReactorMaintenanceRecord, true>;
      resinShipmentOrders: $ObjectMetadata.Link<ResinShipmentOrder, false>;
      safetyConcernFlags: $ObjectMetadata.Link<SafetyConcernFlag, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagId'
       */
      flagId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoggedAt'
       */
      loggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OffSpecRate'
       */
      offSpecRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolymerGrade'
       */
      polymerGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentId'
       */
      shipmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WeightKg'
       */
      weightKg: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.PolymerizationBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const PolymerizationBatch = {
  type: 'object',
  apiName: 'PolymerizationBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PolymerizationBatch',
  },
} satisfies PolymerizationBatch & { internalDoNotUseMetadata: { rid: string } } as PolymerizationBatch;
