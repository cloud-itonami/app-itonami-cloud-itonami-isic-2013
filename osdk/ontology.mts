import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2013 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPolymerizationBatch = defineObject({
  apiName: "PolymerizationBatch",
  displayName: "Polymerization Batch",
  pluralDisplayName: "Polymerization Batchs",
  description: "A single production batch of resin or synthetic rubber logged during polymerization or compounding.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    polymerGrade: str(),
    weightKg: dbl(),
    offSpecRate: dbl(),
    loggedAt: ts(),
    flagId: str(),
    shipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReactorMaintenanceRecord = defineObject({
  apiName: "ReactorMaintenanceRecord",
  displayName: "Reactor Maintenance Record",
  pluralDisplayName: "Reactor Maintenance Records",
  description: "Scheduled or completed maintenance event for a polymerization or compounding reactor.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    reactorId: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    isOverdue: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during plant operations requiring operator review.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severityLevel: str(),
    description: str(),
    raisedAt: ts(),
    isResolved: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResinShipmentOrder = defineObject({
  apiName: "ResinShipmentOrder",
  displayName: "Resin Shipment Order",
  pluralDisplayName: "Resin Shipment Orders",
  description: "An outbound shipment coordination record for resin or synthetic rubber primary forms.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationConverter: str(),
    quantityKg: dbl(),
    primaryFormType: str(),
    dispatchedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantOperator = defineObject({
  apiName: "PlantOperator",
  displayName: "Plant Operator",
  pluralDisplayName: "Plant Operators",
  description: "A qualified human operator responsible for coordinating primary-forms plant operations.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    activeSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the plant operations audit ledger.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedInReactor = defineLink({
  apiName: "batchProducedInReactor",
  one: {
    object: objPolymerizationBatch,
    metadata: {
      apiName: "reactorMaintenanceRecords",
      displayName: "reactorMaintenanceRecords",
      pluralDisplayName: "reactorMaintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactorMaintenanceRecord,
    metadata: {
      apiName: "polymerizationBatches",
      displayName: "polymerizationBatches",
      pluralDisplayName: "polymerizationBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkSafetyFlagRaisedForBatch = defineLink({
  apiName: "safetyFlagRaisedForBatch",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "polymerizationBatches",
      displayName: "polymerizationBatches",
      pluralDisplayName: "polymerizationBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolymerizationBatch,
    metadata: {
      apiName: "safetyConcernFlags",
      displayName: "safetyConcernFlags",
      pluralDisplayName: "safetyConcernFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flagId",
});

export const linkShipmentContainsBatch = defineLink({
  apiName: "shipmentContainsBatch",
  one: {
    object: objResinShipmentOrder,
    metadata: {
      apiName: "polymerizationBatches",
      displayName: "polymerizationBatches",
      pluralDisplayName: "polymerizationBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolymerizationBatch,
    metadata: {
      apiName: "resinShipmentOrders",
      displayName: "resinShipmentOrders",
      pluralDisplayName: "resinShipmentOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shipmentId",
});

export const linkOperatorRaisedSafetyFlag = defineLink({
  apiName: "operatorRaisedSafetyFlag",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "safetyConcernFlags",
      displayName: "safetyConcernFlags",
      pluralDisplayName: "safetyConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "plantOperators",
      displayName: "plantOperators",
      pluralDisplayName: "plantOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkAuditEntryForShipment = defineLink({
  apiName: "auditEntryForShipment",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "resinShipmentOrders",
      displayName: "resinShipmentOrders",
      pluralDisplayName: "resinShipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResinShipmentOrder,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objPolymerizationBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Record a new polymerization or compounding batch with grade, weight, and off-spec rate data.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    polymerGrade: reqStr(),
    weightKg: reqDbl(),
    offSpecRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleReactorMaintenance = defineCreateObjectAction({
  objectType: objReactorMaintenanceRecord,
  apiName: "schedule-reactor-maintenance",
  displayName: "Schedule Reactor Maintenance",
  description: "Create or update a maintenance schedule entry for a polymerization or compounding reactor.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    reactorId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "raise-safety-concern",
  displayName: "Raise Safety Concern",
  description: "Flag a safety concern during plant operations for operator review and resolution.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqStr(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchResinShipment = defineCreateObjectAction({
  objectType: objResinShipmentOrder,
  apiName: "dispatch-resin-shipment",
  displayName: "Dispatch Resin Shipment",
  description: "Coordinate and record an outbound shipment of primary-forms resin or synthetic rubber to a downstream converter.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationConverter: reqStr(),
    quantityKg: reqDbl(),
    primaryFormType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable entry to the plant operations audit ledger recording an action taken by an operator or governor.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
