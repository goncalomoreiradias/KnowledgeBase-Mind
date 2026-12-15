import type { CustomUseCaseFolder, UserIdeaNote } from '../types/schema';

const NOTES_STORAGE_KEY = 'it-atlas:user-idea-notes:v1';
const FOLDERS_STORAGE_KEY = 'it-atlas:custom-folders:v1';

const SEED_NOTES: UserIdeaNote[] = [
  {
    id: 'seed-note-1',
    useCaseId: 'uc-mainframe-to-cloud',
    title: 'Avaliar impacto de MIPS no Mainframe antes de escolher CDC',
    content:
      'Confirmar com a equipa de Infraestrutura Mainframe se as tabelas DB2 de Core Banking já têm replicação ativa para uma réplica / log reader, para não sobrecarregar transações em tempo real (MIPS).',
    kind: 'Risco',
    createdAt: '2026-12-10T10:00:00Z',
    updatedAt: '2026-12-10T10:00:00Z',
  },
  {
    id: 'seed-note-2',
    useCaseId: 'uc-mainframe-to-cloud',
    title: 'Validar latência exigida pela camada ODL',
    content:
      'Se os canais digitais (App Mobile / Homebanking) precisarem de saldos em menos de 5 segundos, avançar para Opção A (CDC + Kafka/PubSub). Se for apenas reporte D+1 regulatório, Opção B (Batch) reduz muito o custo e complexidade.',
    kind: 'Ideia',
    createdAt: '2026-12-12T15:30:00Z',
    updatedAt: '2026-12-12T15:30:00Z',
  },
  {
    id: 'seed-note-3',
    useCaseId: 'uc-data-layers-governance',
    title: 'Definir Data Owners por domínio antes de abrir a EDL',
    content:
      'Sem Data Governance clara (Data Catalog + PII Masking), os dados sensíveis de clientes (NIF, IBAN) não podem passar diretamente de ODL para consumo analítico self-service na ADL/EDL.',
    kind: 'Decisão',
    createdAt: '2026-12-14T09:15:00Z',
    updatedAt: '2026-12-14T09:15:00Z',
  },
];

/**
 * Repository abstraction for user notes & custom use-case folders.
 * Currently backed by localStorage; designed to swap cleanly to Supabase / PostgreSQL + Google Auth.
 */
export const NotesRepository = {
  getAllNotes(): UserIdeaNote[] {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(SEED_NOTES));
        return SEED_NOTES;
      }
      return JSON.parse(raw) as UserIdeaNote[];
    } catch {
      return SEED_NOTES;
    }
  },

  saveAllNotes(notes: UserIdeaNote[]): void {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore quota errors in restricted environments
    }
  },

  addNote(input: Omit<UserIdeaNote, 'id' | 'createdAt' | 'updatedAt'>): UserIdeaNote {
    const notes = this.getAllNotes();
    const now = new Date().toISOString();
    const created: UserIdeaNote = {
      ...input,
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: now,
      updatedAt: now,
    };
    this.saveAllNotes([created, ...notes]);
    return created;
  },

  deleteNote(id: string): UserIdeaNote[] {
    const next = this.getAllNotes().filter((n) => n.id !== id);
    this.saveAllNotes(next);
    return next;
  },

  getCustomFolders(): CustomUseCaseFolder[] {
    try {
      const raw = localStorage.getItem(FOLDERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CustomUseCaseFolder[]) : [];
    } catch {
      return [];
    }
  },

  addCustomFolder(title: string, description: string): CustomUseCaseFolder {
    const folders = this.getCustomFolders();
    const created: CustomUseCaseFolder = {
      id: `custom-uc-${Date.now()}`,
      title,
      description,
      createdAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(FOLDERS_STORAGE_KEY, JSON.stringify([created, ...folders]));
    } catch {
      // ignore
    }
    return created;
  },
};
