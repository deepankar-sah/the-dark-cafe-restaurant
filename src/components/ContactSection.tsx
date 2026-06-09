"use client";

import React, { useState, useRef } from "react";
import { Phone, MapPin, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import { toast, Toaster } from "sonner";
import Reveal from "@/components/Reveal";
import { createReservation } from "@/lib/api";

const SEATING = ["Family", "Couple", "Friends", "Smoker Zone"];

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  group_size: number;
  seating: string;
  notes: string;
}

interface SuccessResponse {
  name: string;
  phone: string;
  date: string;
  time: string;
  group_size: number;
  seating: string;
  notes: string;
}

/**
 * ContactSection component.
 * Reusable layout block containing reservation forms, details, maps, and online delivery links.
 */
export default function ContactSection(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    date: "",
    time: "",
    group_size: 2,
    seating: "Family",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<SuccessResponse | null>(null);

  const update = (k: keyof FormState, v: string | number) => {
    setForm((f) => ({ ...f, [k]: v }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      toast.error("Please fill in name, phone, date and time.");
      return;
    }
    setLoading(true);
    try {
      const res = await createReservation({
        ...form,
        group_size: Number(form.group_size) || 1,
      });
      setSuccess(res);
      toast.success("Table requested! We'll call you to confirm.");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.detail || "Something went wrong. Please call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="py-24 px-6 md:px-16 w-full bg-background overflow-hidden relative scroll-mt-20"
    >
      <Toaster theme="dark" position="top-center" richColors />
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="kicker">Reserve</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-4 max-w-4xl leading-[1.05]">
            Come Over. We're<br />
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>almost</span> always open.
          </h1>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12">
          {/* Left Column: Details & Connect */}
          <Reveal>
            <div className="space-y-8">
              <div>
                <div className="kicker mb-3">Address</div>
                <p className="text-lg text-[#F5F0E8]/85 leading-relaxed flex items-start gap-3 font-sans">
                  <MapPin className="text-[#C9A84C] mt-1 flex-shrink-0" size={20} />
                  1, Old Jakkanpur,
                  <br />
                  Fraser Road Area,
                  <br />
                  Patna, Bihar 800001
                </p>
              </div>
              <div>
                <div className="kicker mb-3">Phone</div>
                <a
                  href="tel:08804584435"
                  className="text-lg text-[#F5F0E8] hover:text-[#C9A84C] flex items-center gap-3 transition-colors font-sans"
                >
                  <Phone className="text-[#C9A84C]" size={20} /> 088045 84435
                </a>
              </div>
              <div>
                <div className="kicker mb-3">Hours</div>
                <p className="text-lg text-[#F5F0E8]/85 flex items-center gap-3 font-sans">
                  <Clock className="text-[#C9A84C]" size={20} /> 10 AM – 3 AM, Daily
                </p>
              </div>
              <div>
                <div className="kicker mb-3">Order Online</div>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href="https://www.zomato.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="zomato-link"
                    className="btn-secondary text-sm font-sans"
                  >
                    Order via Zomato
                  </a>
                  <a
                    href="https://www.swiggy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="swiggy-link"
                    className="btn-secondary text-sm font-sans"
                  >
                    Order via Swiggy
                  </a>
                </div>
              </div>

              {/* Styled iframe Map Embed */}
              <div className="dc-card overflow-hidden mt-6 border border-outline-variant/20">
                <iframe
                  title="The Dark Cafe location map embed"
                  src="https://www.google.com/maps?q=Fraser+Road+Area,+Patna,+Bihar+800001&output=embed"
                  className="w-full h-72 grayscale-[0.4] contrast-110 border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Column: Form */}
          <Reveal delay={0.15}>
            <div className="dc-card p-8 md:p-10 border border-primary/20">
              {success ? (
                // Success View
                <div data-testid="reservation-success" className="text-center py-10">
                  <CheckCircle2 size={56} className="text-[#C9A84C] mx-auto" />
                  <h2 className="font-display text-3xl mt-6 font-bold text-on-surface">Table requested.</h2>
                  <p className="mt-4 text-[#F5F0E8]/75 leading-relaxed font-sans text-sm md:text-base">
                    Hey <span className="text-[#C9A84C] font-semibold">{success.name}</span>, we've got your request for{" "}
                    <span className="text-[#C9A84C] font-semibold">{success.group_size}</span> guests on{" "}
                    <span className="text-[#C9A84C] font-semibold">{success.date}</span> at{" "}
                    <span className="text-[#C9A84C] font-semibold">{success.time}</span> (<span>{success.seating} Zone</span>).
                    <br />Our team will call <span className="text-[#C9A84C] font-semibold">{success.phone}</span> shortly to confirm.
                  </p>
                  <button
                    onClick={() => {
                      setSuccess(null);
                      setForm({
                        name: "",
                        phone: "",
                        date: "",
                        time: "",
                        group_size: 2,
                        seating: "Family",
                        notes: "",
                      });
                    }}
                    data-testid="new-reservation-btn"
                    className="btn-secondary text-sm mt-8 cursor-pointer"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                // Form View
                <form onSubmit={submit} className="space-y-5" data-testid="reservation-form">
                  <div className="kicker">Book a Table</div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold !mt-2 text-on-surface">Pick your night.</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 !mt-8">
                    <div className="flex flex-col gap-1.5">
                      <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 font-semibold font-sans">Name</label>
                      <input
                        data-testid="form-name"
                        type="text"
                        className="dc-input focus:outline-none"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 font-semibold font-sans">Phone</label>
                      <input
                        data-testid="form-phone"
                        type="tel"
                        className="dc-input focus:outline-none"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="10-digit mobile"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 font-semibold font-sans">Date</label>
                      <input
                        data-testid="form-date"
                        type="date"
                        className="dc-input focus:outline-none [color-scheme:dark]"
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 font-semibold font-sans">Time</label>
                      <input
                        data-testid="form-time"
                        type="time"
                        className="dc-input focus:outline-none [color-scheme:dark]"
                        value={form.time}
                        onChange={(e) => update("time", e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 font-semibold font-sans">Guests</label>
                      <input
                        data-testid="form-guests"
                        type="number"
                        min="1"
                        max="30"
                        className="dc-input focus:outline-none"
                        value={form.group_size}
                        onChange={(e) => update("group_size", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 mb-3 font-semibold font-sans">Seating Preference</label>
                    <div className="flex flex-wrap gap-2">
                      {SEATING.map((s) => (
                        <button
                          type="button"
                          key={s}
                          data-testid={`seating-${s.replace(/\s+/g, "-").toLowerCase()}`}
                          onClick={() => update("seating", s)}
                          className={`px-5 py-3.5 rounded-full text-xs tracking-[0.2em] uppercase font-semibold border transition-all cursor-pointer ${
                            form.seating === s
                              ? "bg-[#C9A84C] text-[#0D0D0D] border-[#C9A84C]"
                              : "text-[#F5F0E8] border-[#C9A84C]/30 hover:border-[#C9A84C]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="block text-xs tracking-[0.25em] uppercase text-[#F5F0E8]/60 font-semibold font-sans">Notes (optional)</label>
                    <textarea
                      data-testid="form-notes"
                      className="dc-input min-h-[90px] focus:outline-none resize-none"
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      placeholder="Birthday? Allergies? Tell us anything."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="form-submit"
                    className="btn-primary w-full justify-center disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? "Reserving…" : "Book My Table"}
                  </button>

                  <p className="text-xs text-[#F5F0E8]/45 text-center !mt-4 flex items-center gap-1.5 justify-center font-sans">
                    <MessageCircle size={12} /> We'll call you on the number provided to confirm.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
