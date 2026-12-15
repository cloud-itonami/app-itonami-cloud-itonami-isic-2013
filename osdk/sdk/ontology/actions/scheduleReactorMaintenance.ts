import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleReactorMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isOverdue: {
      displayName: 'IsOverdue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceId: {
      displayName: 'MaintenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reactorId: {
      displayName: 'ReactorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create or update a maintenance schedule entry for a polymerization or compounding reactor.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverdue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceId: ActionParam.PrimitiveType<'string'>;

    readonly reactorId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a maintenance schedule entry for a polymerization or compounding reactor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleReactorMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleReactorMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a maintenance schedule entry for a polymerization or compounding reactor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverdue]
 * @param {ActionParam.PrimitiveType<"string">} maintenanceId
 * @param {ActionParam.PrimitiveType<"string">} reactorId
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleReactorMaintenance extends ActionDefinition<scheduleReactorMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleReactorMaintenance';
    description: 'Create or update a maintenance schedule entry for a polymerization or compounding reactor.';
    displayName: 'Schedule Reactor Maintenance';
    modifiedEntities: {
      ReactorMaintenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleReactorMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-reactor-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-reactor-maintenance';

    signatures: scheduleReactorMaintenance.Signatures;
  };
  apiName: 'scheduleReactorMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-reactor-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleReactorMaintenance: scheduleReactorMaintenance = {
  apiName: 'scheduleReactorMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-reactor-maintenance',
  osdkMetadata: $osdkMetadata,
};
