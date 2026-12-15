import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logOreProduction {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    oreGradePercent: {
      displayName: 'OreGradePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tonnageOutput: {
      displayName: 'TonnageOutput';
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
   * Appends a new ore production record to the audit ledger with grade and tonnage data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly oreGradePercent: ActionParam.PrimitiveType<'double'>;

    readonly shiftId: ActionParam.PrimitiveType<'string'>;

    readonly tonnageOutput: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new ore production record to the audit ledger with grade and tonnage data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logOreProduction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logOreProduction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new ore production record to the audit ledger with grade and tonnage data.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"double">} oreGradePercent
 * @param {ActionParam.PrimitiveType<"string">} shiftId
 * @param {ActionParam.PrimitiveType<"double">} tonnageOutput
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logOreProduction extends ActionDefinition<logOreProduction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logOreProduction';
    description: 'Appends a new ore production record to the audit ledger with grade and tonnage data.';
    displayName: 'Log Ore Production Record';
    modifiedEntities: {
      OreProductionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logOreProduction.ParamsDefinition;
    rid: 'ri.action.log-ore-production';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-ore-production';

    signatures: logOreProduction.Signatures;
  };
  apiName: 'logOreProduction';
  type: 'action';
  unsanitizedApiName: 'log-ore-production';
  osdkMetadata: typeof $osdkMetadata;
}

export const logOreProduction: logOreProduction = {
  apiName: 'logOreProduction',
  type: 'action',
  unsanitizedApiName: 'log-ore-production',
  osdkMetadata: $osdkMetadata,
};
