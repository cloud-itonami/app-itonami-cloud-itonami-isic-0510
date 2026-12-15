export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0510" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-051-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hardcoalminingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0510" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hard Coal Mining Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Back-office ontology for ISIC Rev.4 0510 (Mining of hard coal) covering production records, maintenance scheduling, safety concerns, and coal shipment coordination governed by a CoalMiningGovernor sta" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hard-coal-mining-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CoalProductionRecord": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcern": "entityId",
  "CoalShipment": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-shift": {
    "objectType": "CoalProductionRecord",
    "primaryKey": "entityId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "CoalShipment",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
