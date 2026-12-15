export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2013" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-201-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.primaryplasticsrubbermanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2013" as const;
export const ONTOLOGY_DISPLAY_NAME = "Primary Forms Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2013 plastics-and-synthetic-rubber primary-forms plant operations covering polymerization batches, reactor maintenance, safety flags, and resin shipment coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/primary-plastics-rubber-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PolymerizationBatch": "batchId",
  "ReactorMaintenanceRecord": "maintenanceId",
  "SafetyConcernFlag": "flagId",
  "ResinShipmentOrder": "shipmentId",
  "PlantOperator": "operatorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "PolymerizationBatch",
    "primaryKey": "batchId"
  },
  "schedule-reactor-maintenance": {
    "objectType": "ReactorMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "dispatch-resin-shipment": {
    "objectType": "ResinShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
