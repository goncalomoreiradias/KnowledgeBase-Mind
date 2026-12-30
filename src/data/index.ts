import { KnowledgeGraphEngine } from '../engine/graphEngine';
import { ACRONYMS } from './acronyms';
import { CONCEPTS_AI_AND_ENTERPRISE } from './conceptsAiAndEnterprise';
import { CONCEPTS_ARCHITECT_ACRONYMS } from './conceptsArchitectAcronyms';
import { CONCEPTS_CLOUD_NATIVE_TOOLS } from './conceptsCloudNativeTools';
import { CONCEPTS_CROSS_SECTOR_CORE } from './conceptsCrossSectorCore';
import { CONCEPTS_CRYPTOGRAPHY } from './conceptsCryptography';
import { CONCEPTS_DATA_DB_MAINFRAME } from './conceptsDataDbMainframe';
import { CONCEPTS_EXPANSION_FIVE_PILLARS } from './conceptsExpansion';
import { CONCEPTS_INFRA_NET_SEC } from './conceptsInfraNetSec';
import { CONCEPTS_INTEGRATION_EIP } from './conceptsIntegrationEip';
import { CONCEPTS_SENIOR_ENGINEERING } from './conceptsSeniorEngineering';
import { CONCEPTS_SILICON_SOFTWARE_DEVOPS } from './conceptsSiliconSoftwareDevOps';
import { DOMAINS, UNIVERSES } from './domains';
import { RELATIONS as BASE_RELATIONS } from './relations';
import { RELATIONS_CROSS_SECTOR } from './relationsCrossSector';
import { RELATIONS_CRYPTOGRAPHY } from './relationsCryptography';
import { RELATIONS_EXPANSION_FIVE_PILLARS } from './relationsExpansion';
import { RELATIONS_SENIOR_ENGINEERING } from './relationsSeniorEngineering';
import { SUBMAPS } from './submaps';
import { USE_CASES } from './useCases';

export const ALL_CONCEPTS = [
  ...CONCEPTS_SILICON_SOFTWARE_DEVOPS,
  ...CONCEPTS_INFRA_NET_SEC,
  ...CONCEPTS_DATA_DB_MAINFRAME,
  ...CONCEPTS_AI_AND_ENTERPRISE,
  ...CONCEPTS_ARCHITECT_ACRONYMS,
  ...CONCEPTS_CLOUD_NATIVE_TOOLS,
  ...CONCEPTS_INTEGRATION_EIP,
  ...CONCEPTS_EXPANSION_FIVE_PILLARS,
  ...CONCEPTS_SENIOR_ENGINEERING,
  ...CONCEPTS_CROSS_SECTOR_CORE,
  ...CONCEPTS_CRYPTOGRAPHY,
];

export const RELATIONS = [
  ...BASE_RELATIONS,
  ...RELATIONS_EXPANSION_FIVE_PILLARS,
  ...RELATIONS_SENIOR_ENGINEERING,
  ...RELATIONS_CROSS_SECTOR,
  ...RELATIONS_CRYPTOGRAPHY,
];

export const knowledgeGraph = new KnowledgeGraphEngine(DOMAINS, ALL_CONCEPTS, RELATIONS);

if (knowledgeGraph.integrityErrors.length > 0) {
  console.warn('[MindAtlas] Relational integrity warnings:', knowledgeGraph.integrityErrors);
}

export { ACRONYMS, DOMAINS, SUBMAPS, UNIVERSES, USE_CASES };
