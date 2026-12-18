import React, { useEffect, useRef, useState } from 'react';
import { Check, Cloud, CloudOff, Loader2, LogOut, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

export const AccountMenuButton: React.FC = () => {
  const { user, loading, syncStatus, isConfigured, authError, signIn, signOut, clearError } =
    useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSetupHint, setShowSetupHint] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen && !showSetupHint) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setShowSetupHint(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [menuOpen, showSetupHint]);

  if (loading) {
    return (
      <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-black/[0.08] bg-white">
        <Loader2 className="w-3.5 h-3.5 text-[#8C8A82] animate-spin" />
      </div>
    );
  }

  // Signed-in state: Google avatar + subtle Cloud sync status + dropdown
  if (user) {
    const initials = (user.displayName ?? user.email ?? 'U')
      .split(' ')
      .map((s) => s[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-white hover:bg-black/[0.02] border border-black/[0.09] transition-all cursor-pointer shadow-[0_1px_2px_rgba(17,17,16,0.03)]"
          title={`Sessão iniciada como ${user.displayName ?? user.email}`}
        >
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName ?? 'Conta Google'}
              referrerPolicy="no-referrer"
              className="w-6 h-6 rounded-full object-cover border border-black/10"
            />
          ) : (
            <span className="w-6 h-6 rounded-full bg-[#121211] text-[#FAFAF8] text-[10px] font-mono flex items-center justify-center">
              {initials}
            </span>
          )}
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#111110]">
            {syncStatus === 'syncing' ? (
              <>
                <Loader2 className="w-3 h-3 text-[#C9A86A] animate-spin" />
                <span className="hidden lg:inline text-[#63625C]">A guardar...</span>
              </>
            ) : syncStatus === 'error' ? (
              <>
                <CloudOff className="w-3 h-3 text-[#B84A2E]" />
                <span className="hidden lg:inline text-[#B84A2E]">Offline</span>
              </>
            ) : (
              <>
                <Cloud className="w-3 h-3 text-emerald-600" />
                <span className="hidden lg:inline text-[#4A4944]">Sincronizado</span>
              </>
            )}
          </span>
        </button>

        {menuOpen && (
          <div className="atlas-fade absolute right-0 top-full mt-2 w-72 rounded-2xl bg-white border border-black/[0.1] shadow-[0_24px_60px_-15px_rgba(17,17,16,0.22)] p-3.5 z-50 space-y-3">
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-black/[0.07]">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName ?? 'Conta Google'}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-black/10 shrink-0"
                />
              ) : (
                <span className="w-9 h-9 rounded-full bg-[#121211] text-[#FAFAF8] text-xs font-mono flex items-center justify-center shrink-0">
                  {initials}
                </span>
              )}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#111110] truncate">
                  {user.displayName ?? 'Utilizador MindAtlas'}
                </div>
                <div className="text-[11px] text-[#63625C] truncate">{user.email}</div>
              </div>
            </div>

            <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.06] px-3 py-2 flex items-center justify-between gap-2">
              <div className="text-[11px] text-[#4A4944]">
                Receitas &amp; Progresso IT na Cloud
              </div>
              {syncStatus === 'synced' ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-700 shrink-0">
                  <Check className="w-3 h-3" /> Ativo
                </span>
              ) : syncStatus === 'syncing' ? (
                <span className="text-[10px] font-mono text-[#9A6B2F] shrink-0">A guardar...</span>
              ) : (
                <span className="text-[10px] font-mono text-[#B84A2E] shrink-0">Erro sync</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                void signOut();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.05] border border-black/[0.08] text-xs font-medium text-[#111110] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#63625C]" />
              <span>Terminar sessão</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // Signed-out state: Clean Google Sign-In button
  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => {
          if (!isConfigured) {
            setShowSetupHint((v) => !v);
          } else {
            void signIn();
          }
        }}
        className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-all duration-200 cursor-pointer shadow-[0_1px_3px_rgba(17,17,16,0.12)]"
        title="Entrar com Google para sincronizar receitas e progresso entre dispositivos"
      >
        <span className="w-4 h-4 rounded-full bg-white flex items-center justify-center shrink-0">
          <GoogleMark className="w-2.5 h-2.5" />
        </span>
        <span className="hidden sm:inline">Entrar</span>
      </button>

      {(showSetupHint || authError) && (
        <div className="atlas-fade absolute right-0 top-full mt-2 w-80 rounded-2xl bg-white border border-black/[0.1] shadow-[0_24px_60px_-15px_rgba(17,17,16,0.22)] p-4 z-50 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="text-xs font-semibold text-[#111110]">
              {authError ? 'Aviso de Autenticação' : 'Ligar Conta Google (Firebase)'}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowSetupHint(false);
                clearError();
              }}
              className="text-[#8C8A82] hover:text-[#111110] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11.5px] text-[#5C544D] leading-relaxed">
            {authError ??
              'A sincronização Google + Firestore já está integrada no código! Só falta colar as 6 variáveis VITE_FIREBASE_* nas Environment Variables da Vercel (ou .env.local) e autorizar knowledge-base-mind.vercel.app.'}
          </p>
          <div className="text-[10.5px] font-mono text-[#7A726B] bg-[#FAFAF8] border border-black/[0.06] rounded-lg px-2.5 py-1.5">
            Por agora os teus dados ficam guardados localmente neste dispositivo.
          </div>
        </div>
      )}
    </div>
  );
};
