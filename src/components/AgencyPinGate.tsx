import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck, Tv, Flame, AlertCircle } from 'lucide-react';
import { AGENCY_PIN, APP_VERSION, EDITION_META, IS_ONE_EDITION } from '../config/edition';

const AGENCY_SESSION_KEY = 'rl_agency_pin_unlocked_v1';

export function isAgencyUnlocked(): boolean {
  if (!IS_ONE_EDITION) return true;
  try {
    return sessionStorage.getItem(AGENCY_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function lockAgencySession(): void {
  try {
    sessionStorage.removeItem(AGENCY_SESSION_KEY);
  } catch {
    // ignore
  }
}

interface AgencyPinGateProps {
  children: React.ReactNode;
}

export const AgencyPinGate: React.FC<AgencyPinGateProps> = ({ children }) => {
  const [unlocked, setUnlocked] = useState<boolean>(isAgencyUnlocked);
  const [pinInput, setPinInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!IS_ONE_EDITION || unlocked) {
    return <>{children}</>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === AGENCY_PIN) {
      try {
        sessionStorage.setItem(AGENCY_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setErrorMsg(null);
      setUnlocked(true);
    } else {
      setErrorMsg('PIN incorrecto. Acceso exclusivo para personal autorizado de Red Lion.');
      setPinInput('');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(220,38,38,0.4), transparent 50%), radial-gradient(circle at 80% 80%, rgba(245,158,11,0.3), transparent 55%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl bg-zinc-900/95 border border-zinc-800 p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-red-600 to-amber-500 flex items-center justify-center shadow-lg">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-white">
                Red Lion {EDITION_META.name}
              </div>
              <div className="text-[11px] text-amber-400 font-semibold">
                v{APP_VERSION} • Pago Único
              </div>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/40 flex items-center gap-1">
            <Lock className="w-3 h-3" /> Agencia
          </span>
        </div>

        <h1 className="text-xl font-black text-white mb-2">
          Panel restringido a Agencia Red Lion
        </h1>
        <p className="text-xs text-zinc-400 leading-relaxed mb-6">
          Esta pantalla opera en edición <strong className="text-zinc-200">MenuSync ONE (Pago Único)</strong>.
          Para solicitar cambios de precios, platos o diseño en tu menú, contacta a tu asesor de Red Lion.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1.5">
              PIN de Agencia Red Lion
            </label>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Ingresa el PIN de agencia..."
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-400 rounded-xl px-4 py-3 text-center text-lg font-mono tracking-[0.35em] text-white focus:outline-none"
            />
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            Desbloquear Panel Interno
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between gap-2">
          <span className="text-[11px] text-zinc-500">¿Buscas ver el menú en TV?</span>
          <Link
            to="/player"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-amber-300 border border-zinc-700 transition"
          >
            <Tv className="w-3.5 h-3.5" />
            Abrir Pantalla TV
          </Link>
        </div>
      </div>
    </div>
  );
};
