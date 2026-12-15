export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0710" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-071-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ironoreminingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0710" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iron Ore Mining Operations Coordinator" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 0710 iron ore mining coordination, covering production logging, maintenance scheduling, safety flagging, and shipment coordination under an Iron Ore Governor complianc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iron-ore-mining-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OreProductionRecord": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "ShipmentOrder": "entityId",
  "GovernorDecision": "entityId",
  "AdvisorProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-ore-production": {
    "objectType": "OreProductionRecord",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "coordinate-ore-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "submit-advisor-proposal": {
    "objectType": "AdvisorProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
