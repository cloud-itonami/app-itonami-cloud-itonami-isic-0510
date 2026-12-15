import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierName: {
      displayName: 'CarrierName';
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
    destinationFacility: {
      displayName: 'DestinationFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tonnageDispatched: {
      displayName: 'TonnageDispatched';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    tonnageOrdered: {
      displayName: 'TonnageOrdered';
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
   * Updates a CoalShipment to in-transit status, recording the dispatch timestamp and carrier assignment.
   */
  export interface Params {
    readonly carrierName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly tonnageDispatched?: ActionParam.PrimitiveType<'double'> | null;

    readonly tonnageOrdered: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a CoalShipment to in-transit status, recording the dispatch timestamp and carrier assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a CoalShipment to in-transit status, recording the dispatch timestamp and carrier assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} carrierName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"double">} [tonnageDispatched]
 * @param {ActionParam.PrimitiveType<"double">} tonnageOrdered
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchShipment extends ActionDefinition<dispatchShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchShipment';
    description: 'Updates a CoalShipment to in-transit status, recording the dispatch timestamp and carrier assignment.';
    displayName: 'Dispatch Shipment';
    modifiedEntities: {
      CoalShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-shipment';

    signatures: dispatchShipment.Signatures;
  };
  apiName: 'dispatchShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchShipment: dispatchShipment = {
  apiName: 'dispatchShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-shipment',
  osdkMetadata: $osdkMetadata,
};
