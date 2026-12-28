import { FormEvent, useMemo, useState } from 'react';
import {
  Calendar,
  FileText,
  Mail,
  Map,
  MessageSquare,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { LeadStatus, LeadType, SafariLead, useSiteData } from '../../context/SiteDataContext';
import { WhatsAppIcon } from '../SocialIcons';
import { AdminDocumentModal, DocumentModalMode } from './AdminDocumentModal';

interface AdminLeadsTabProps {
  onNotify: (msg: string) => void;
}

const STATUS_META: Record<LeadStatus, { label: string; badgeClass: string }> = {
  new: { label: 'New', badgeClass: 'bg-amber-100 text-amber-900 border-amber-200' },
  contacted: { label: 'Contacted', badgeClass: 'bg-sky-100 text-sky-900 border-sky-200' },
  confirmed: { label: 'Confirmed', badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200' },
  completed: { label: 'Completed', badgeClass: 'bg-stone-200 text-stone-800 border-stone-300' },
  cancelled: { label: 'Cancelled', badgeClass: 'bg-red-100 text-red-800 border-red-200' },
};

function cleanPhoneForWa(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function AdminLeadsTab({ onNotify }: AdminLeadsTabProps) {
  const { leads, packages, addLead, updateLeadStatus, updateLeadAdminNotes, deleteLead } =
    useSiteData();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | LeadType>('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [docModalMode, setDocModalMode] = useState<DocumentModalMode | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);

  // Offline lead form state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newPackageTitle, setNewPackageTitle] = useState(packages[0]?.title ?? 'Custom Kenya Safari');
  const [newDate, setNewDate] = useState('');
  const [newAdults, setNewAdults] = useState(2);
  const [newBudget, setNewBudget] = useState('');
  const [newType, setNewType] = useState<LeadType>('booking');
  const [newNotes, setNewNotes] = useState('');

  const selectedLead: SafariLead | null = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (typeFilter !== 'all' && lead.type !== typeFilter) return false;
      if (!q) return true;
      return (
        lead.fullName.toLowerCase().includes(q) ||
        lead.packageTitle.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q)
      );
    });
  }, [leads, search, statusFilter, typeFilter]);

  const handleCreateOfflineLead = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    const created = addLead({
      type: newType,
      fullName: newName.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim(),
      packageTitle: newPackageTitle.trim() || 'Custom Kenya Safari',
      arrivalDate: newDate.trim() || 'Flexible',
      adults: Math.max(1, newAdults),
      children: 0,
      estimatedTotalUsd: newBudget ? Number(newBudget) : undefined,
      notes: newNotes.trim() || undefined,
    });
    setShowNewModal(false);
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewDate('');
    setNewBudget('');
    setNewNotes('');
    setSelectedLeadId(created.id);
    onNotify(`Logged new ${newType} for ${created.fullName}`);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-black/8 shadow-xs">
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-[#6B4E2A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest name, phone, email, safari..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/10 text-sm text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | LeadStatus)}
            className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/10 text-sm font-semibold text-[#2C3B1F]"
          >
            <option value="all">All Statuses ({leads.length})</option>
            {(Object.keys(STATUS_META) as LeadStatus[]).map((st) => (
              <option key={st} value={st}>
                {STATUS_META[st].label}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | LeadType)}
            className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/10 text-sm font-semibold text-[#2C3B1F]"
          >
            <option value="all">All Types</option>
            <option value="booking">Online Bookings</option>
            <option value="inquiry">Contact Inquiries</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Log Offline Lead</span>
        </button>
      </div>

      {/* Leads List + Detail Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 space-y-3">
          {filtered.map((lead) => {
            const isSelected = lead.id === selectedLead?.id;
            const meta = STATUS_META[lead.status];
            return (
              <button
                key={lead.id}
                type="button"
                onClick={() => setSelectedLeadId(lead.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#D2691E] ring-2 ring-[#D2691E]/20 shadow-md'
                    : 'bg-white border-black/8 hover:border-[#D4AF37] shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FAF7F2] text-[#6B4E2A] border border-black/8">
                        {lead.type}
                      </span>
                      <span className="text-[11px] text-[#6B4E2A]">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#2C3B1F] text-base truncate">{lead.fullName}</h3>
                    <p className="text-xs font-semibold text-[#9A430D] mt-0.5 truncate">
                      {lead.packageTitle}
                    </p>
                  </div>

                  {typeof lead.estimatedTotalUsd === 'number' && (
                    <div className="text-right shrink-0">
                      <div className="text-[10px] uppercase tracking-wider text-[#6B4E2A] font-semibold">
                        Est. Value
                      </div>
                      <div className="text-base font-extrabold text-[#2C3B1F] tabular-nums">
                        ${lead.estimatedTotalUsd.toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-black/6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B4E2A]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D2691E]" />
                    {lead.arrivalDate || 'Flexible'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#D2691E]" />
                    {lead.adults} Adult{lead.adults !== 1 ? 's' : ''}
                    {lead.children > 0 ? `, ${lead.children} Child` : ''}
                  </span>
                  <span className="tabular-nums">{lead.phone}</span>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl p-10 text-center border border-black/8 text-[#6B4E2A]">
              No bookings or inquiries match the current filters.
            </div>
          )}
        </div>

        {/* Lead Detail Inspector */}
        <div className="xl:col-span-5 bg-white rounded-2xl border border-black/8 shadow-xs p-5 sm:p-6 sticky top-24">
          {selectedLead ? (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-black/8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A430D]">
                    {selectedLead.type === 'booking' ? 'Safari Booking Request' : 'Safari Inquiry'}
                  </span>
                  <h3 className="text-xl font-bold text-[#2C3B1F] mt-0.5">
                    {selectedLead.fullName}
                  </h3>
                  <p className="text-xs text-[#6B4E2A] mt-0.5">
                    Submitted {new Date(selectedLead.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`Delete lead for ${selectedLead.fullName}?`)) return;
                    deleteLead(selectedLead.id);
                    setSelectedLeadId(null);
                    onNotify(`Deleted lead for ${selectedLead.fullName}`);
                  }}
                  className="p-2 rounded-xl text-red-600 hover:bg-red-50 cursor-pointer"
                  title="Delete lead"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-2">
                  Pipeline Status
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(STATUS_META) as LeadStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        updateLeadStatus(selectedLead.id, st);
                        onNotify(`Marked ${selectedLead.fullName} as ${STATUS_META[st].label}`);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedLead.status === st
                          ? 'bg-[#2C3B1F] text-white border-[#2C3B1F]'
                          : 'bg-[#FAF7F2] text-[#2C3B1F] border-black/10 hover:border-[#D4AF37]'
                      }`}
                    >
                      {STATUS_META[st].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trip Summary Grid */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-black/8 space-y-2 text-sm">
                <div className="font-bold text-[#2C3B1F]">{selectedLead.packageTitle}</div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#5C4426] pt-1">
                  <div>
                    <span className="font-semibold text-[#2C3B1F]">Arrival:</span>{' '}
                    {selectedLead.arrivalDate}
                  </div>
                  <div>
                    <span className="font-semibold text-[#2C3B1F]">Guests:</span>{' '}
                    {selectedLead.adults}A{selectedLead.children > 0 ? ` + ${selectedLead.children}C` : ''}
                  </div>
                  {selectedLead.lodgeTier && (
                    <div>
                      <span className="font-semibold text-[#2C3B1F]">Tier:</span>{' '}
                      {selectedLead.lodgeTier}
                    </div>
                  )}
                  {selectedLead.vehicle && (
                    <div>
                      <span className="font-semibold text-[#2C3B1F]">Vehicle:</span>{' '}
                      {selectedLead.vehicle}
                    </div>
                  )}
                  {selectedLead.countryOfResidence && (
                    <div>
                      <span className="font-semibold text-[#2C3B1F]">Country:</span>{' '}
                      {selectedLead.countryOfResidence}
                    </div>
                  )}
                  {typeof selectedLead.estimatedTotalUsd === 'number' && (
                    <div>
                      <span className="font-semibold text-[#2C3B1F]">Est. Total:</span> $
                      {selectedLead.estimatedTotalUsd.toLocaleString()} USD
                    </div>
                  )}
                </div>
              </div>

              {/* Guest Notes */}
              {selectedLead.notes && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Guest Notes
                  </div>
                  <p className="text-sm text-[#3D2F1F] bg-[#FAF7F2] p-3.5 rounded-xl border border-black/6 whitespace-pre-wrap">
                    {selectedLead.notes}
                  </p>
                </div>
              )}

              {/* Generate & Send Official Documents */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A430D]">
                  Send Official Documents
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDocModalMode('invoice')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Generate Invoice</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocModalMode('itinerary')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    <Map className="w-4 h-4" />
                    <span>Send Itinerary</span>
                  </button>
                </div>
                {(selectedLead.lastInvoiceSentAt || selectedLead.lastItinerarySentAt) && (
                  <div className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 space-y-0.5">
                    {selectedLead.lastInvoiceSentAt && (
                      <div>
                        Invoice <strong>{selectedLead.lastInvoiceNumber}</strong> sent{' '}
                        {new Date(selectedLead.lastInvoiceSentAt).toLocaleString()}
                      </div>
                    )}
                    {selectedLead.lastItinerarySentAt && (
                      <div>
                        Itinerary sent {new Date(selectedLead.lastItinerarySentAt).toLocaleString()}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Direct Reply Actions */}
              <div className="flex flex-wrap gap-2.5">
                {cleanPhoneForWa(selectedLead.phone) && (
                  <a
                    href={`https://wa.me/${cleanPhoneForWa(selectedLead.phone)}?text=${encodeURIComponent(
                      `Jambo ${selectedLead.fullName}! Thank you for contacting Awili Untamed Safaris regarding "${selectedLead.packageTitle}".`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Guest</span>
                  </a>
                )}
                {selectedLead.email && (
                  <a
                    href={`mailto:${selectedLead.email}?subject=${encodeURIComponent(
                      `Your Awili Untamed Safaris Quote — ${selectedLead.packageTitle}`
                    )}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-xs font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Guest</span>
                  </a>
                )}
              </div>

              {/* Internal Admin Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1.5">
                  Internal Team Notes (Private)
                </label>
                <textarea
                  rows={3}
                  value={selectedLead.adminNotes ?? ''}
                  onChange={(e) => updateLeadAdminNotes(selectedLead.id, e.target.value)}
                  placeholder="Add lodge availability notes, deposit status, assigned guide..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-[#6B4E2A]">
              <MessageSquare className="w-9 h-9 mx-auto mb-3 text-[#D4AF37]" />
              <p className="text-sm font-semibold text-[#2C3B1F]">Select a booking or inquiry</p>
              <p className="text-xs mt-1">
                Inspect guest details, update status, reply on WhatsApp, or add private notes.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Invoice & Itinerary Generator Modal */}
      {selectedLead && docModalMode && (
        <AdminDocumentModal
          lead={selectedLead}
          mode={docModalMode}
          onClose={() => setDocModalMode(null)}
          onNotify={onNotify}
        />
      )}

      {/* Log Offline Lead Modal */}
      {showNewModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowNewModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between">
              <h2 className="text-base font-bold">Log Offline Booking / WhatsApp Lead</h2>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateOfflineLead} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Lead Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as LeadType)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-semibold text-[#2C3B1F]"
                  >
                    <option value="booking">Booking</option>
                    <option value="inquiry">Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Adults</label>
                  <input
                    type="number"
                    min={1}
                    value={newAdults}
                    onChange={(e) => setNewAdults(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Guest Full Name *</label>
                <input
                  required
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Phone / WhatsApp *</label>
                  <input
                    required
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+254..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Email</label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Safari Package</label>
                <select
                  value={newPackageTitle}
                  onChange={(e) => setNewPackageTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                  <option value="Custom Kenya Safari Itinerary">Custom Kenya Safari Itinerary</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Arrival Date</label>
                  <input
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    placeholder="e.g. July 2027"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Est. Value (USD)</label>
                  <input
                    type="number"
                    min={0}
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    placeholder="2500"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 rounded-xl border border-black/12 text-sm font-semibold text-[#2C3B1F] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2C3B1F] text-white text-sm font-bold cursor-pointer"
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
