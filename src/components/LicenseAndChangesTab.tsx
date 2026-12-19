import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  CalendarClock,
  Receipt,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  DollarSign,
  Lock,
  Globe,
} from 'lucide-react';
import { useMenuSync } from '../context/MenuSyncContext';
import {
  BillingCycle,
  ChangeRequestStatus,
  ChangeRequestType,
  HostingMode,
  LicenseInfo,
} from '../types/menu';
import { APP_EDITION, APP_VERSION, EDITION_META, IS_ONE_EDITION } from '../config/edition';

export function getLicenseExpiryStatus(license?: LicenseInfo): {
  status: 'permanent' | 'active' | 'expiring_soon' | 'expired';
  daysLeft: number | null;
} {
  if (!license || license.edition === 'one' || license.billing_cycle === 'one_time' || !license.expires_at) {
    return { status: 'permanent', daysLeft: null };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(`${license.expires_at}T00:00:00`);
  const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return { status: 'expired', daysLeft: diffDays };
  if (diffDays <= 7) return { status: 'expiring_soon', daysLeft: diffDays };
  return { status: 'active', daysLeft: diffDays };
}

const CHANGE_TYPE_CATALOG: Array<{
  value: ChangeRequestType;
  label: string;
  flexDefaultUsd: number;
  oneDefaultUsd: number;
}> = [
  {
    value: 'price_batch',
    label: 'Cambio de precios / agotados (hasta 10 platos)',
    flexDefaultUsd: 0,
    oneDefaultUsd: 20,
  },
  {
    value: 'add_remove_dish',
    label: 'Agregar o quitar plato con foto',
    flexDefaultUsd: 0,
    oneDefaultUsd: 10,
  },
  {
    value: 'promo_video_swap',
    label: 'Cambiar video promocional',
    flexDefaultUsd: 0,
    oneDefaultUsd: 25,
  },
  {
    value: 'design_change',
    label: 'Cambio de diseño (colores, plantilla, marca)',
    flexDefaultUsd: 150,
    oneDefaultUsd: 150,
  },
  {
    value: 'major_change',
    label: 'Cambio mayor (nueva TV, nuevo layout o función)',
    flexDefaultUsd: 300,
    oneDefaultUsd: 300,
  },
];

const STATUS_META: Record<
  ChangeRequestStatus,
  { label: string; badgeClass: string; next?: ChangeRequestStatus; nextLabel?: string }
> = {
  pending: {
    label: 'Pendiente',
    badgeClass: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    next: 'quoted',
    nextLabel: 'Marcar Cotizado',
  },
  quoted: {
    label: 'Cotizado',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/40',
    next: 'invoiced',
    nextLabel: 'Marcar Facturado',
  },
  invoiced: {
    label: 'Facturado',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    next: 'published',
    nextLabel: 'Marcar Publicado',
  },
  published: {
    label: 'Publicado',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
};

function addDaysIso(baseIso: string | null, days: number): string {
  const base = baseIso ? new Date(`${baseIso}T00:00:00`) : new Date();
  const now = new Date();
  const start = base.getTime() > now.getTime() ? base : now;
  start.setDate(start.getDate() + days);
  return start.toISOString().slice(0, 10);
}

export const LicenseAndChangesTab: React.FC = () => {
  const {
    state,
    updateLicenseInfo,
    addChangeRequest,
    updateChangeRequestStatus,
    deleteChangeRequest,
  } = useMenuSync();

  const license: LicenseInfo = state.organization.license || {
    edition: APP_EDITION,
    billing_cycle: IS_ONE_EDITION ? 'one_time' : 'monthly',
    starts_at: new Date().toISOString().slice(0, 10),
    expires_at: IS_ONE_EDITION ? null : addDaysIso(null, 30),
    hosting_mode: 'redlion_annual',
    domain_bound: 'menu.redliongrill.com',
  };

  const expiry = useMemo(() => getLicenseExpiryStatus(license), [license]);
  const requests = state.changeRequests || [];

  // Form state for new change request
  const [reqType, setReqType] = useState<ChangeRequestType>(
    IS_ONE_EDITION ? 'price_batch' : 'design_change'
  );
  const [reqClient, setReqClient] = useState<string>(state.organization.name);
  const [reqDescription, setReqDescription] = useState<string>('');
  const [reqAmount, setReqAmount] = useState<string>(
    IS_ONE_EDITION ? '20' : '150'
  );
  const [reqInvoiceRef, setReqInvoiceRef] = useState<string>('');

  const handleSelectType = (nextType: ChangeRequestType) => {
    setReqType(nextType);
    const found = CHANGE_TYPE_CATALOG.find((t) => t.value === nextType);
    if (found) {
      const suggested = IS_ONE_EDITION
        ? found.oneDefaultUsd
        : found.flexDefaultUsd;
      setReqAmount(String(suggested));
    }
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqDescription.trim()) return;
    addChangeRequest({
      client_name: reqClient || state.organization.name,
      edition: APP_EDITION,
      type: reqType,
      description: reqDescription,
      amount_usd: parseFloat(reqAmount) || 0,
      invoice_ref: reqInvoiceRef,
    });
    setReqDescription('');
    setReqInvoiceRef('');
  };

  const totals = useMemo(() => {
    return requests.reduce(
      (acc, r) => {
        if (r.status === 'pending' || r.status === 'quoted') {
          acc.pendingUsd += r.amount_usd;
        } else if (r.status === 'invoiced') {
          acc.invoicedUsd += r.amount_usd;
        } else if (r.status === 'published') {
          acc.publishedUsd += r.amount_usd;
        }
        return acc;
      },
      { pendingUsd: 0, invoicedUsd: 0, publishedUsd: 0 }
    );
  }, [requests]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-['Outfit'] text-white flex items-center gap-2">
            <Receipt className="w-6 h-6 text-amber-400" />
            Licencia Comercial &amp; Solicitudes de Cambio
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Control de edición ({EDITION_META.name} v{APP_VERSION}), vigencia de renta y registro de modificaciones facturables.
          </p>
        </div>

        <span
          className={`px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border flex items-center gap-1.5 ${
            IS_ONE_EDITION
              ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
              : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
          }`}
        >
          {IS_ONE_EDITION ? <Lock className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
          Edición Activa: {EDITION_META.name} ({EDITION_META.code})
        </span>
      </div>

      {/* SECTION 1: LICENSE & RENTAL EXPIRY */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base text-white">
              Estado de Licencia y Vigencia ({EDITION_META.tagline})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {expiry.status === 'permanent' && (
              <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/15 text-amber-300 border border-amber-500/40">
                ★ Licencia Permanente (Pago Único)
              </span>
            )}
            {expiry.status === 'active' && (
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">
                ✓ Renta Activa ({expiry.daysLeft} días restantes)
              </span>
            )}
            {expiry.status === 'expiring_soon' && (
              <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-400 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                Vence pronto ({expiry.daysLeft} días)
              </span>
            )}
            {expiry.status === 'expired' && (
              <span className="px-3 py-1 rounded-full text-xs font-black bg-red-500/20 text-red-300 border border-red-500 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                Renta Vencida (hace {Math.abs(expiry.daysLeft || 0)} días)
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
              Ciclo de Facturación
            </label>
            <select
              value={license.billing_cycle}
              onChange={(e) => {
                const cycle = e.target.value as BillingCycle;
                updateLicenseInfo({
                  billing_cycle: cycle,
                  expires_at:
                    cycle === 'one_time'
                      ? null
                      : cycle === 'monthly'
                      ? addDaysIso(null, 30)
                      : cycle === 'quarterly'
                      ? addDaysIso(null, 90)
                      : addDaysIso(null, 180),
                });
              }}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white font-semibold"
            >
              <option value="monthly">FLEX — Mensual (30 días)</option>
              <option value="quarterly">FLEX — Trimestral (-10% / 90 días)</option>
              <option value="semiannual">FLEX — Semestral (-15% / 180 días)</option>
              <option value="one_time">ONE — Pago Único (Sin vencimiento)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
              Fecha de Vencimiento
            </label>
            <input
              type="date"
              disabled={license.billing_cycle === 'one_time'}
              value={license.expires_at || ''}
              onChange={(e) =>
                updateLicenseInfo({ expires_at: e.target.value || null })
              }
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white disabled:opacity-40"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
              Modalidad de Hosting
            </label>
            <select
              value={license.hosting_mode}
              onChange={(e) =>
                updateLicenseInfo({
                  hosting_mode: e.target.value as HostingMode,
                })
              }
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white font-semibold"
            >
              <option value="redlion_annual">
                Hosting Red Lion (Cuota anual $60–$120)
              </option>
              <option value="client_hosting">
                Hosting propio del cliente (Hostinger)
              </option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 mb-1 flex items-center gap-1">
              <Globe className="w-3 h-3 text-amber-400" /> Dominio Autorizado
            </label>
            <input
              type="text"
              value={license.domain_bound}
              onChange={(e) =>
                updateLicenseInfo({ domain_bound: e.target.value })
              }
              placeholder="menu.restaurante.com"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-200 font-mono"
            />
          </div>
        </div>

        {/* Quick Renewal Buttons for FLEX */}
        {license.billing_cycle !== 'one_time' && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800/80">
            <span className="text-[11px] text-zinc-400 font-semibold mr-1">
              Renovación rápida:
            </span>
            <button
              type="button"
              onClick={() =>
                updateLicenseInfo({
                  billing_cycle: 'monthly',
                  expires_at: addDaysIso(license.expires_at, 30),
                })
              }
              className="px-3 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
            >
              +1 Mes (30d)
            </button>
            <button
              type="button"
              onClick={() =>
                updateLicenseInfo({
                  billing_cycle: 'quarterly',
                  expires_at: addDaysIso(license.expires_at, 90),
                })
              }
              className="px-3 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
            >
              +1 Trimestre (90d)
            </button>
            <button
              type="button"
              onClick={() =>
                updateLicenseInfo({
                  billing_cycle: 'semiannual',
                  expires_at: addDaysIso(license.expires_at, 180),
                })
              }
              className="px-3 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
            >
              +1 Semestre (180d)
            </button>
            <button
              type="button"
              onClick={() =>
                updateLicenseInfo({
                  expires_at: addDaysIso(null, 5),
                })
              }
              className="ml-auto px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-300 text-[11px] font-semibold cursor-pointer"
              title="Prueba el banner de aviso de vencimiento (5 días)"
            >
              Simular aviso (5 días)
            </button>
          </div>
        )}
      </div>

      {/* SECTION 2: BILLABLE CHANGE REQUESTS MODULE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form: New Change Request */}
        <form
          onSubmit={handleCreateRequest}
          className="lg:col-span-5 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 space-y-4 h-fit"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-400" />
              Nueva Solicitud de Cambio
            </h3>
            <span className="text-[10px] font-mono text-zinc-400 uppercase">
              Tarifario {EDITION_META.code}
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Cliente / Restaurante
            </label>
            <input
              type="text"
              value={reqClient}
              onChange={(e) => setReqClient(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Tipo de Modificación
            </label>
            <select
              value={reqType}
              onChange={(e) =>
                handleSelectType(e.target.value as ChangeRequestType)
              }
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white font-semibold"
            >
              {CHANGE_TYPE_CATALOG.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Descripción del Cambio Solicitado
            </label>
            <textarea
              rows={3}
              value={reqDescription}
              onChange={(e) => setReqDescription(e.target.value)}
              placeholder="Ej: Actualizar precios de 8 hamburguesas y agregar combo familiar de fin de semana..."
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Monto a Facturar (USD)
              </label>
              <input
                type="number"
                min={0}
                step="1"
                value={reqAmount}
                onChange={(e) => setReqAmount(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-amber-300"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Nº Factura (Opcional)
              </label>
              <input
                type="text"
                value={reqInvoiceRef}
                onChange={(e) => setReqInvoiceRef(e.target.value)}
                placeholder="FAC-2026-002"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-xs transition cursor-pointer shadow"
          >
            + Registrar Solicitud Facturable
          </button>
        </form>

        {/* History & Financial Summary */}
        <div className="lg:col-span-7 space-y-4">
          {/* KPI Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-[11px] text-zinc-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-zinc-400" /> Pendiente / Cotizado
              </div>
              <div className="text-xl font-black text-white mt-1">
                ${totals.pendingUsd.toFixed(2)}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-[11px] text-amber-300 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" /> Facturado
              </div>
              <div className="text-xl font-black text-amber-400 mt-1">
                ${totals.invoicedUsd.toFixed(2)}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800">
              <div className="text-[11px] text-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Publicado
              </div>
              <div className="text-xl font-black text-emerald-400 mt-1">
                ${totals.publishedUsd.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Requests List */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 space-y-3">
            <h3 className="font-bold text-sm text-white">
              Historial de Solicitudes ({requests.length})
            </h3>

            {requests.length === 0 ? (
              <p className="text-xs text-zinc-500 py-6 text-center">
                Aún no hay solicitudes de cambio registradas.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {requests.map((req) => {
                  const meta = STATUS_META[req.status];
                  const typeLabel =
                    CHANGE_TYPE_CATALOG.find((t) => t.value === req.type)
                      ?.label || req.type;
                  return (
                    <div
                      key={req.id}
                      className="p-3.5 rounded-xl bg-zinc-950/90 border border-zinc-800 flex flex-col gap-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400 uppercase">
                            {req.edition}
                          </span>
                          {req.invoice_ref && (
                            <span className="text-[10px] font-mono text-amber-300">
                              #{req.invoice_ref}
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-black text-amber-400">
                          ${req.amount_usd.toFixed(2)} USD
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-bold text-white">
                          {req.client_name} —{' '}
                          <span className="text-zinc-400 font-normal">
                            {typeLabel}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-300 mt-0.5">
                          {req.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-zinc-900">
                        <span className="text-[10px] text-zinc-500">
                          {new Date(req.created_at).toLocaleDateString('es-ES', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {meta.next && (
                            <button
                              type="button"
                              onClick={() =>
                                updateChangeRequestStatus(req.id, meta.next!)
                              }
                              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 text-[11px] font-bold transition cursor-pointer"
                            >
                              {meta.nextLabel} →
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteChangeRequest(req.id)}
                            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition cursor-pointer"
                            title="Eliminar solicitud"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
