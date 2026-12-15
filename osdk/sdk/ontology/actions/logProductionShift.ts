import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewHeadcount: {
      displayName: 'CrewHeadcount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    equipmentUtilizationPercent: {
      displayName: 'EquipmentUtilizationPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftType: {
      displayName: 'ShiftType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tonnageExtracted: {
      displayName: 'TonnageExtracted';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new CoalProductionRecord capturing shift tonnage, equipment utilization, and crew data for a given shift.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewHeadcount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentUtilizationPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftType: ActionParam.PrimitiveType<'string'>;

    readonly tonnageExtracted: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new CoalProductionRecord capturing shift tonnage, equipment utilization, and crew data for a given shift.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new CoalProductionRecord capturing shift tonnage, equipment utilization, and crew data for a given shift.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crewHeadcount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [equipmentUtilizationPercent]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"string">} shiftType
 * @param {ActionParam.PrimitiveType<"double">} tonnageExtracted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProductionShift extends ActionDefinition<logProductionShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionShift';
    description: 'Creates a new CoalProductionRecord capturing shift tonnage, equipment utilization, and crew data for a given shift.';
    displayName: 'Log Production Shift';
    modifiedEntities: {
      CoalProductionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionShift.ParamsDefinition;
    rid: 'ri.action.log-production-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-shift';

    signatures: logProductionShift.Signatures;
  };
  apiName: 'logProductionShift';
  type: 'action';
  unsanitizedApiName: 'log-production-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionShift: logProductionShift = {
  apiName: 'logProductionShift',
  type: 'action',
  unsanitizedApiName: 'log-production-shift',
  osdkMetadata: $osdkMetadata,
};
