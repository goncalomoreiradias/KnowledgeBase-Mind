import React from 'react';
import type { VendorId } from '../../types/schema';

interface VendorMeta {
  label: string;
  bg: string;
  border: string;
  text: string;
  renderMark: (size: number) => React.ReactNode;
}

export const VENDOR_META: Record<VendorId, VendorMeta> = {
  aws: {
    label: 'AWS',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#232F3E" />
        <text x="16" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">AWS</text>
        <path d="M6.5 21.5C11 25 20.5 25.2 25 21.6" stroke="#FF9900" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M23.2 20.2L25.8 21.5L24.5 24" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  gcp: {
    label: 'Google Cloud',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#FFFFFF" stroke="#E2E8F0" />
        <path d="M20.2 12.2A5.5 5.5 0 0 0 9.8 14.3" stroke="#EA4335" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M9.8 14.3A4.2 4.2 0 0 0 10.5 22.5H16" stroke="#FBBC05" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M16 22.5H21.2A4 4 0 0 0 21.8 14.6" stroke="#34A853" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M20.2 12.2A5.2 5.2 0 0 1 22.2 14.8" stroke="#4285F4" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    ),
  },
  azure: {
    label: 'Microsoft Azure',
    bg: '#EFF6FF',
    border: '#BAE6FD',
    text: '#0369A1',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#F0F9FF" />
        <path d="M13.5 7L6.5 24H12L17 11.5L13.5 7Z" fill="#0078D4" />
        <path d="M14.5 8.5L21 24H25.5L17.8 7L14.5 8.5Z" fill="#50E6FF" />
        <path d="M11.5 21.2H24.2L25.5 24H10.2L11.5 21.2Z" fill="#005BA1" />
      </svg>
    ),
  },
  oracle: {
    label: 'Oracle',
    bg: '#FEF2F2',
    border: '#FECACA',
    text: '#B91C1C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#C74634" />
        <rect x="6" y="10.5" width="20" height="11" rx="5.5" stroke="#FFFFFF" strokeWidth="2.8" />
      </svg>
    ),
  },
  ibm: {
    label: 'IBM / Mainframe',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1E40AF',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0F62FE" />
        <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900" letterSpacing="0.8" fontFamily="Inter, sans-serif">IBM</text>
        <line x1="5" y1="13" x2="27" y2="13" stroke="#0F62FE" strokeWidth="0.9" />
        <line x1="5" y1="16" x2="27" y2="16" stroke="#0F62FE" strokeWidth="0.9" />
        <line x1="5" y1="19" x2="27" y2="19" stroke="#0F62FE" strokeWidth="0.9" />
      </svg>
    ),
  },
  postgresql: {
    label: 'PostgreSQL',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1E3A8A',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#336791" />
        <path d="M10 14.5C10 10.5 13 8.5 16.5 8.5C20 8.5 22.5 10.8 22.5 14.2C22.5 17 21 19 19 20V23.5C19 24.3 18 24.5 17.5 23.8L16 21.5C12.5 21.3 10 18.5 10 14.5Z" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        <circle cx="14.5" cy="13.5" r="1.2" fill="#FFFFFF" />
        <path d="M19.5 16.5C21.5 16.5 22.8 18 22.5 20.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  mysql: {
    label: 'MySQL',
    bg: '#ECFEFF',
    border: '#A5F3FC',
    text: '#0E7490',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#00758F" />
        <path d="M8 20C10.5 13 15 10 21.5 11C19 13 18.5 15 22.5 17.5C19 17.2 17 18.5 15.5 21.5C13.8 19.5 11.2 19.2 8 20Z" fill="#F29111" />
        <circle cx="17.2" cy="13.2" r="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  sqlserver: {
    label: 'SQL Server',
    bg: '#FEF2F2',
    border: '#FECACA',
    text: '#991B1B',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#CC2927" />
        <ellipse cx="16" cy="11" rx="7" ry="3" stroke="#FFFFFF" strokeWidth="1.9" />
        <path d="M9 11V21C9 22.6 12.1 24 16 24C19.9 24 23 22.6 23 21V11" stroke="#FFFFFF" strokeWidth="1.9" />
        <path d="M9 16C9 17.6 12.1 19 16 19C19.9 19 23 17.6 23 16" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
    ),
  },
  mongodb: {
    label: 'MongoDB',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#047857',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#001E2B" />
        <path d="M16 6.5C16 6.5 21.5 11.8 21.5 17.5C21.5 21.5 18.8 24 16 25.5C13.2 24 10.5 21.5 10.5 17.5C10.5 11.8 16 6.5 16 6.5Z" fill="#00ED64" />
        <line x1="16" y1="11" x2="16" y2="25.5" stroke="#00684A" strokeWidth="1.4" />
      </svg>
    ),
  },
  redis: {
    label: 'Redis',
    bg: '#FEF2F2',
    border: '#FECACA',
    text: '#DC2626',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#DC382D" />
        <polygon points="16,7 25,11.5 16,16 7,11.5" fill="#FFFFFF" />
        <polyline points="7,16 16,20.5 25,16" stroke="#FFFFFF" strokeWidth="2.1" fill="none" strokeLinejoin="round" />
        <polyline points="7,20.5 16,25 25,20.5" stroke="#FECACA" strokeWidth="2.1" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
  kafka: {
    label: 'Apache Kafka',
    bg: '#F8FAFC',
    border: '#CBD5E1',
    text: '#0F172A',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0F172A" />
        <circle cx="13" cy="16" r="3" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="13" cy="8.5" r="2.2" stroke="#FFFFFF" strokeWidth="1.8" />
        <circle cx="13" cy="23.5" r="2.2" stroke="#FFFFFF" strokeWidth="1.8" />
        <circle cx="21.5" cy="11.5" r="2.2" stroke="#38BDF8" strokeWidth="1.8" />
        <circle cx="21.5" cy="20.5" r="2.2" stroke="#38BDF8" strokeWidth="1.8" />
        <line x1="13" y1="10.7" x2="13" y2="13" stroke="#FFFFFF" strokeWidth="1.8" />
        <line x1="13" y1="19" x2="13" y2="21.3" stroke="#FFFFFF" strokeWidth="1.8" />
        <line x1="15.6" y1="14.6" x2="19.5" y2="12.5" stroke="#38BDF8" strokeWidth="1.8" />
        <line x1="15.6" y1="17.4" x2="19.5" y2="19.5" stroke="#38BDF8" strokeWidth="1.8" />
      </svg>
    ),
  },
  debezium: {
    label: 'Debezium CDC',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#047857',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#065F46" />
        <circle cx="11" cy="11" r="2.5" fill="#34D399" />
        <circle cx="21" cy="11" r="2.5" fill="#A7F3D0" />
        <circle cx="16" cy="16" r="2.8" fill="#FFFFFF" />
        <circle cx="11" cy="21" r="2.5" fill="#A7F3D0" />
        <circle cx="21" cy="21" r="2.5" fill="#34D399" />
      </svg>
    ),
  },
  docker: {
    label: 'Docker',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#2496ED" />
        <rect x="8" y="13" width="3.5" height="3" rx="0.5" fill="#FFFFFF" />
        <rect x="12.5" y="13" width="3.5" height="3" rx="0.5" fill="#FFFFFF" />
        <rect x="17" y="13" width="3.5" height="3" rx="0.5" fill="#FFFFFF" />
        <rect x="12.5" y="9" width="3.5" height="3" rx="0.5" fill="#FFFFFF" />
        <path d="M6.5 17.5H23.5C25 17.5 26 16.5 26.5 15.5C26 20 22.5 23 16 23C10 23 7 20.5 6.5 17.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  kubernetes: {
    label: 'Kubernetes',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#326CE5" />
        <polygon points="16,6 24.5,11 24.5,21 16,26 7.5,21 7.5,11" stroke="#FFFFFF" strokeWidth="1.9" fill="none" />
        <circle cx="16" cy="16" r="3.2" stroke="#FFFFFF" strokeWidth="1.8" />
        <line x1="16" y1="8.5" x2="16" y2="12.8" stroke="#FFFFFF" strokeWidth="1.7" />
        <line x1="16" y1="19.2" x2="16" y2="23.5" stroke="#FFFFFF" strokeWidth="1.7" />
        <line x1="9.5" y1="12.5" x2="13.2" y2="14.5" stroke="#FFFFFF" strokeWidth="1.7" />
        <line x1="22.5" y1="12.5" x2="18.8" y2="14.5" stroke="#FFFFFF" strokeWidth="1.7" />
        <line x1="9.5" y1="19.5" x2="13.2" y2="17.5" stroke="#FFFFFF" strokeWidth="1.7" />
        <line x1="22.5" y1="19.5" x2="18.8" y2="17.5" stroke="#FFFFFF" strokeWidth="1.7" />
      </svg>
    ),
  },
  snowflake: {
    label: 'Snowflake',
    bg: '#ECFEFF',
    border: '#A5F3FC',
    text: '#0284C7',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#29B5E8" />
        <line x1="16" y1="7" x2="16" y2="25" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="8.2" y1="11.5" x2="23.8" y2="20.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="23.8" y1="11.5" x2="8.2" y2="20.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2.6" fill="#29B5E8" stroke="#FFFFFF" strokeWidth="1.9" />
      </svg>
    ),
  },
  databricks: {
    label: 'Databricks',
    bg: '#FFF1F2',
    border: '#FECDD3',
    text: '#BE123C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#FF3621" />
        <polygon points="16,7 24.5,11.5 16,16 7.5,11.5" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <polyline points="7.5,16 16,20.5 24.5,16" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <polyline points="7.5,20.5 16,25 24.5,20.5" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
  bigquery: {
    label: 'BigQuery',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#4285F4" />
        <circle cx="14.5" cy="14.5" r="6.5" stroke="#FFFFFF" strokeWidth="2.2" />
        <line x1="19.5" y1="19.5" x2="24.5" y2="24.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="11.2" y="14.2" width="1.8" height="3.2" fill="#FFFFFF" />
        <rect x="13.7" y="11.8" width="1.8" height="5.6" fill="#FFFFFF" />
        <rect x="16.2" y="13.2" width="1.8" height="4.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  spark: {
    label: 'Apache Spark',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#E25A1C" />
        <path d="M17.5 6.5L19.5 13L25.5 14L20.5 18L22 24.5L16 20.8L10 24.5L11.5 18L6.5 14L12.5 13L17.5 6.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  qlik: {
    label: 'Qlik Replicate',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#15803D',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#009845" />
        <circle cx="15.5" cy="15.5" r="6.5" stroke="#FFFFFF" strokeWidth="2.6" />
        <line x1="19.5" y1="19.5" x2="24.5" y2="24.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  cloudflare: {
    label: 'Cloudflare',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#EA580C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#F38020" />
        <path d="M9 21H23.2A3.3 3.3 0 0 0 23.5 14.5A5.2 5.2 0 0 0 13.5 12.8A4.2 4.2 0 0 0 9 21Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  nginx: {
    label: 'NGINX',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#15803D',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#009639" />
        <path d="M10.5 22V10L21.5 22V10" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  'model-armor': {
    label: 'Google Model Armor',
    bg: '#EEF2FF',
    border: '#C7D2FE',
    text: '#4338CA',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#4F46E5" />
        <path d="M16 6.5L24 9.8V16.2C24 21 20.6 24.4 16 26C11.4 24.4 8 21 8 16.2V9.8L16 6.5Z" stroke="#FFFFFF" strokeWidth="2.1" fill="none" />
        <path d="M16 11L17.3 14.4L20.8 15.5L17.3 16.6L16 20L14.7 16.6L11.2 15.5L14.7 14.4L16 11Z" fill="#A5B4FC" />
      </svg>
    ),
  },
  apigee: {
    label: 'Apigee / API GW',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#FF6D00" />
        <path d="M8 16H24M16 8V24" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="16" cy="16" r="4" fill="#FF6D00" stroke="#FFFFFF" strokeWidth="2.2" />
      </svg>
    ),
  },
  terraform: {
    label: 'Terraform',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    text: '#6D28D9',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#7B42BC" />
        <polygon points="8,8.5 14.5,12 14.5,18.5 8,15" fill="#FFFFFF" />
        <polygon points="16,12.8 22.5,16.3 22.5,22.8 16,19.3" fill="#FFFFFF" />
        <polygon points="16,20.5 22.5,24 22.5,25.8 16,22.3" fill="#DDD6FE" />
      </svg>
    ),
  },
  vmware: {
    label: 'VMware',
    bg: '#F1F5F9',
    border: '#CBD5E1',
    text: '#334155',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#475569" />
        <rect x="7" y="10" width="11" height="11" rx="2" stroke="#FFFFFF" strokeWidth="2.2" />
        <rect x="14" y="11" width="11" height="11" rx="2" stroke="#38BDF8" strokeWidth="2.2" />
      </svg>
    ),
  },
  'pub-sub': {
    label: 'Cloud Pub/Sub',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#1A73E8" />
        <circle cx="16" cy="16" r="3.2" fill="#FFFFFF" />
        <circle cx="9.5" cy="11" r="2" fill="#BFDBFE" />
        <circle cx="22.5" cy="11" r="2" fill="#BFDBFE" />
        <circle cx="9.5" cy="21" r="2" fill="#BFDBFE" />
        <circle cx="22.5" cy="21" r="2" fill="#BFDBFE" />
        <line x1="11.2" y1="12.2" x2="13.5" y2="14" stroke="#FFFFFF" strokeWidth="1.6" />
        <line x1="20.8" y1="12.2" x2="18.5" y2="14" stroke="#FFFFFF" strokeWidth="1.6" />
        <line x1="11.2" y1="19.8" x2="13.5" y2="18" stroke="#FFFFFF" strokeWidth="1.6" />
        <line x1="20.8" y1="19.8" x2="18.5" y2="18" stroke="#FFFFFF" strokeWidth="1.6" />
      </svg>
    ),
  },
  dataflow: {
    label: 'Cloud Dataflow',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#2563EB" />
        <path d="M8 16H24M18 10L24 16L18 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="10" r="2" fill="#93C5FD" />
        <circle cx="10" cy="22" r="2" fill="#93C5FD" />
      </svg>
    ),
  },
  collibra: {
    label: 'Collibra',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#047857',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#059669" />
        <path d="M21 12A6.5 6.5 0 1 0 21 20" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="20.5" cy="16" r="2" fill="#A7F3D0" />
      </svg>
    ),
  },
  purview: {
    label: 'Microsoft Purview',
    bg: '#EEF2FF',
    border: '#C7D2FE',
    text: '#3730A3',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#4338CA" />
        <path d="M7.5 16C10.5 11.5 21.5 11.5 24.5 16C21.5 20.5 10.5 20.5 7.5 16Z" stroke="#FFFFFF" strokeWidth="2.1" />
        <circle cx="16" cy="16" r="2.6" fill="#FFFFFF" />
      </svg>
    ),
  },
  dataplex: {
    label: 'Google Dataplex',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#1D4ED8" />
        <polygon points="16,7 24,11.5 16,16 8,11.5" fill="#93C5FD" />
        <polygon points="16,16 24,20.5 16,25 8,20.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  nvidia: {
    label: 'NVIDIA',
    bg: '#F7FEE7',
    border: '#D9F99D',
    text: '#3F6212',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#76B900" />
        <path d="M8 16.5C11 11.5 18.5 10.5 23.5 15C20.5 20.5 13 21.5 9.5 17.5C12.5 14 17.5 14 20 16.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  intel: {
    label: 'Intel / x86',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#0068B5',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0068B5" />
        <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">intel</text>
      </svg>
    ),
  },
  arm: {
    label: 'ARM',
    bg: '#ECFEFF',
    border: '#A5F3FC',
    text: '#0091BD',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0091BD" />
        <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">arm</text>
      </svg>
    ),
  },
  linux: {
    label: 'Linux',
    bg: '#FEFCE8',
    border: '#FEF08A',
    text: '#854D0E',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#1E293B" />
        <ellipse cx="16" cy="17.5" rx="6" ry="7.5" fill="#FFFFFF" />
        <circle cx="16" cy="11.5" r="4.5" fill="#0F172A" />
        <circle cx="14.5" cy="11" r="1" fill="#FFFFFF" />
        <circle cx="17.5" cy="11" r="1" fill="#FFFFFF" />
        <polygon points="14.2,13 17.8,13 16,15" fill="#FACC15" />
      </svg>
    ),
  },
  apple: {
    label: 'Apple / iOS',
    bg: '#F8FAFC',
    border: '#CBD5E1',
    text: '#0F172A',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#111827" />
        <path d="M19.5 10.5C19 8.8 17.8 7.6 16.5 7.5C16.2 9.1 17.4 10.5 19.5 10.5Z" fill="#FFFFFF" />
        <path d="M22.2 18.8C21.6 20.5 20.2 23.2 18.5 23.2C17.3 23.2 16.9 22.5 15.8 22.5C14.7 22.5 14.2 23.2 13.1 23.2C11.4 23.2 9.6 20.2 9.6 17.1C9.6 14.3 11.4 12.6 13.3 12.6C14.5 12.6 15.3 13.3 16 13.3C16.7 13.3 17.7 12.5 19 12.6C20.2 12.7 21.3 13.3 21.9 14.3C19.8 15.4 20.2 18.2 22.2 18.8Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  android: {
    label: 'Android / Google Play',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#15803D',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#3DDC84" />
        <path d="M9.5 20.5C9.5 15.5 12.4 12.5 16 12.5C19.6 12.5 22.5 15.5 22.5 20.5H9.5Z" fill="#0F172A" />
        <line x1="12" y1="13.5" x2="10.2" y2="10.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="20" y1="13.5" x2="21.8" y2="10.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="13.5" cy="17" r="1.2" fill="#FFFFFF" />
        <circle cx="18.5" cy="17" r="1.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  react: {
    label: 'React / React Native',
    bg: '#ECFEFF',
    border: '#A5F3FC',
    text: '#0891B2',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0F172A" />
        <ellipse cx="16" cy="16" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="16" cy="16" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 16 16)" />
        <circle cx="16" cy="16" r="2" fill="#61DAFB" />
      </svg>
    ),
  },
  flutter: {
    label: 'Flutter',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#0284C7',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#02569B" />
        <polygon points="17,7 9,15 12,18 23,7" fill="#54C5F8" />
        <polygon points="17,15 12,20 17,25 23,25 18,20 23,15" fill="#FFFFFF" />
      </svg>
    ),
  },
  java: {
    label: 'Java / Spring',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#EA580C" />
        <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">Java</text>
      </svg>
    ),
  },
  python: {
    label: 'Python',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#3776AB" />
        <rect x="11" y="7.5" width="9" height="8" rx="3" fill="#FFFFFF" />
        <rect x="12" y="16.5" width="9" height="8" rx="3" fill="#FFD43B" />
        <circle cx="14" cy="10.5" r="1.1" fill="#3776AB" />
        <circle cx="18" cy="21.5" r="1.1" fill="#3776AB" />
      </svg>
    ),
  },
  github: {
    label: 'GitHub',
    bg: '#F8FAFC',
    border: '#CBD5E1',
    text: '#0F172A',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#181717" />
        <circle cx="16" cy="16" r="8" stroke="#FFFFFF" strokeWidth="1.9" />
        <circle cx="13.5" cy="14" r="1.2" fill="#FFFFFF" />
        <circle cx="18.5" cy="14" r="1.2" fill="#FFFFFF" />
        <path d="M13 19C14.5 20.5 17.5 20.5 19 19" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  datadog: {
    label: 'Datadog',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    text: '#6D28D9',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#632CA6" />
        <path d="M8 19L12.5 13.5L16.5 17.5L21 11L24 14.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="21" cy="11" r="1.8" fill="#C4B5FD" />
      </svg>
    ),
  },
  openai: {
    label: 'OpenAI',
    bg: '#F8FAFC',
    border: '#CBD5E1',
    text: '#0F172A',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#10A37F" />
        <circle cx="16" cy="16" r="7" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="16,10.5 21,13.5 21,18.5 16,21.5 11,18.5 11,13.5" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
      </svg>
    ),
  },
  anthropic: {
    label: 'Anthropic Claude',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#9A3412',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#D97757" />
        <path d="M12 22L16 10L20 22M13.5 18H18.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  gemini: {
    label: 'Google Gemini',
    bg: '#EEF2FF',
    border: '#C7D2FE',
    text: '#4338CA',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#1A73E8" />
        <path d="M16 7C17 12.5 19.5 15 25 16C19.5 17 17 19.5 16 25C15 19.5 12.5 17 7 16C12.5 15 15 12.5 16 7Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  'meta-llama': {
    label: 'Meta Llama (Open-Weight)',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0668E1" />
        <path d="M8.5 19.5C8.5 14 11 11.5 13 11.5C15 11.5 16 14 16 16C16 14 17 11.5 19 11.5C21 11.5 23.5 14 23.5 19.5C23.5 21 22.3 21.5 21 20.5C19.5 19.3 18 16.5 16 16.5C14 16.5 12.5 19.3 11 20.5C9.7 21.5 8.5 21 8.5 19.5Z" stroke="#FFFFFF" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  mistral: {
    label: 'Mistral AI',
    bg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#F97316" />
        <rect x="8" y="9" width="4" height="14" fill="#FFFFFF" />
        <rect x="20" y="9" width="4" height="14" fill="#FFFFFF" />
        <rect x="12" y="13" width="4" height="4" fill="#FEF08A" />
        <rect x="16" y="13" width="4" height="4" fill="#FEF08A" />
        <rect x="14" y="17" width="4" height="4" fill="#FFFFFF" />
      </svg>
    ),
  },
  salesforce: {
    label: 'Salesforce CRM',
    bg: '#EFF6FF',
    border: '#BAE6FD',
    text: '#0284C7',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#00A1E0" />
        <path d="M9.5 20.5H22.2A3.5 3.5 0 0 0 22.5 13.8A5.2 5.2 0 0 0 12.8 12.2A4.2 4.2 0 0 0 9.5 20.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  sap: {
    label: 'SAP ERP',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0FAAFF" />
        <polygon points="6,10 26,10 20,22 6,22" fill="#0057B8" />
        <text x="14.5" y="18.8" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900" fontFamily="Inter, sans-serif">SAP</text>
      </svg>
    ),
  },
  segment: {
    label: 'Twilio Segment (CDP)',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#047857',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#52BD95" />
        <path d="M9 12H23M9 16H19M13 20H23" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  outsystems: {
    label: 'OutSystems',
    bg: '#FEF2F2',
    border: '#FECACA',
    text: '#B91C1C',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#CC2200" />
        <circle cx="16" cy="16" r="7" stroke="#FFFFFF" strokeWidth="3.2" />
      </svg>
    ),
  },
  powerbi: {
    label: 'Microsoft Power BI',
    bg: '#FEFCE8',
    border: '#FDE047',
    text: '#A16207',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#F2C811" />
        <rect x="9" y="17" width="3.5" height="7" rx="1" fill="#1E293B" />
        <rect x="14.2" y="13" width="3.5" height="11" rx="1" fill="#1E293B" />
        <rect x="19.5" y="9" width="3.5" height="15" rx="1" fill="#1E293B" />
      </svg>
    ),
  },
  looker: {
    label: 'Google Looker',
    bg: '#EEF2FF',
    border: '#C7D2FE',
    text: '#4338CA',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#4285F4" />
        <circle cx="18" cy="18" r="5" stroke="#FFFFFF" strokeWidth="2.3" />
        <circle cx="12" cy="11.5" r="2.5" stroke="#BFDBFE" strokeWidth="2" />
      </svg>
    ),
  },
  pinecone: {
    label: 'Pinecone / Vector DB',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#047857',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#0F172A" />
        <circle cx="16" cy="10" r="2.3" fill="#34D399" />
        <circle cx="10.5" cy="17.5" r="2.3" fill="#38BDF8" />
        <circle cx="21.5" cy="17.5" r="2.3" fill="#A78BFA" />
        <circle cx="16" cy="22.5" r="2.3" fill="#FFFFFF" />
        <line x1="16" y1="12.3" x2="11.8" y2="15.8" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="16" y1="12.3" x2="20.2" y2="15.8" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="12.5" y1="19" x2="14.5" y2="21.2" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="19.5" y1="19" x2="17.5" y2="21.2" stroke="#94A3B8" strokeWidth="1.4" />
      </svg>
    ),
  },
  huggingface: {
    label: 'Hugging Face (Open Models)',
    bg: '#FEFCE8',
    border: '#FEF08A',
    text: '#A16207',
    renderMark: (s) => (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="7" fill="#FFD21E" />
        <circle cx="16" cy="16" r="8" fill="#FFFFFF" />
        <circle cx="13" cy="14.5" r="1.3" fill="#1E293B" />
        <circle cx="19" cy="14.5" r="1.3" fill="#1E293B" />
        <path d="M12.5 18.2C13.8 20.2 18.2 20.2 19.5 18.2" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
};

interface VendorLogoProps {
  vendorId: VendorId;
  size?: number;
  showLabel?: boolean;
  className?: string;
}

export const VendorLogo: React.FC<VendorLogoProps> = ({
  vendorId,
  size = 24,
  showLabel = false,
  className = '',
}) => {
  const meta = VENDOR_META[vendorId];
  if (!meta) return null;

  if (!showLabel) {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`} title={meta.label}>
        {meta.renderMark(size)}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-xs font-semibold ${className}`}
      style={{ backgroundColor: meta.bg, borderColor: meta.border, color: meta.text }}
    >
      {meta.renderMark(size)}
      <span>{meta.label}</span>
    </span>
  );
};
