"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "country-flag-icons/3x2/flags.css";
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import {
  ALL_COUNTRIES,
  detectUserCountry,
  getCountryOption,
  getMaxPhoneDigits,
  getTimezoneCountryGuess,
  type CountryCode,
} from "@/lib/phoneUtils";

interface PhoneInputWithCountryProps {
  country: CountryCode;
  onCountryChange: (code: CountryCode) => void;
  phone: string;
  onPhoneChange: (phone: string) => void;
  placeholder?: string;
  variant?: "light" | "dark" | "footer";
  autoDetect?: boolean;
}

/**
 * Global phone number input with searchable country flag dropdown, automatic
 * geo-country detection, and dynamic country example placeholders.
 */
export default function PhoneInputWithCountry({
  country,
  onCountryChange,
  phone,
  onPhoneChange,
  placeholder,
  variant = "light",
  autoDetect = true,
}: PhoneInputWithCountryProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const userPickedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const onCountryChangeRef = useRef(onCountryChange);
  onCountryChangeRef.current = onCountryChange;

  useEffect(() => {
    if (!autoDetect) return;
    let active = true;

    const tzGuess = getTimezoneCountryGuess();
    if (tzGuess && !userPickedRef.current) {
      onCountryChangeRef.current(tzGuess);
    }

    detectUserCountry().then((detected) => {
      if (active && !userPickedRef.current) {
        onCountryChangeRef.current(detected);
      }
    });

    return () => {
      active = false;
    };
  }, [autoDetect]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => searchInputRef.current?.focus(), 20);

    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const selected = useMemo(() => getCountryOption(country), [country]);
  const dynamicPlaceholder = placeholder || "WhatsApp / Mobile Number *";
  const maxDigits = useMemo(
    () => getMaxPhoneDigits(country, phone),
    [country, phone]
  );

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ALL_COUNTRIES;
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [search]);

  function handleSelectCountry(code: CountryCode) {
    userPickedRef.current = true;
    onCountryChange(code);
    const cleanDigits = phone.replace(/\D/g, "");
    const nextMax = getMaxPhoneDigits(code, cleanDigits);
    if (cleanDigits.length > nextMax) {
      onPhoneChange(cleanDigits.slice(0, nextMax));
    }
    setOpen(false);
    setSearch("");
  }

  function handleInputChange(val: string) {
    const trimmed = val.trim();
    if (trimmed.startsWith("+")) {
      const parsed = parsePhoneNumberFromString(trimmed);
      if (parsed?.country) {
        userPickedRef.current = true;
        onCountryChange(parsed.country);
        const nationalDigits = String(parsed.nationalNumber || "").replace(/\D/g, "");
        const maxLen = getMaxPhoneDigits(parsed.country, nationalDigits);
        onPhoneChange(nationalDigits.slice(0, maxLen));
        return;
      }
    }

    const digitsOnly = val.replace(/\D/g, "");
    const maxLen = getMaxPhoneDigits(country, digitsOnly);
    onPhoneChange(digitsOnly.slice(0, maxLen));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const allowedKeys = [
      "Backspace",
      "Delete",
      "Tab",
      "Escape",
      "Enter",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Home",
      "End",
    ];
    if (allowedKeys.includes(e.key)) return;
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  }

  const isFooter = variant === "footer";
  const isDark = variant === "dark";

  const triggerCls = isFooter
    ? "inline-flex items-center gap-1.5 pl-3 pr-2 py-2 text-[12.5px] font-semibold text-white/90 hover:text-[#CAA24B] border-r border-white/15 shrink-0 cursor-pointer"
    : isDark
    ? "inline-flex items-center gap-1.5 px-2.5 py-3 border-[1.5px] border-[#CAA24B]/35 rounded-[10px] text-[13px] font-semibold text-white bg-[#1A1B1D] hover:border-[#CAA24B] shrink-0 cursor-pointer"
    : "inline-flex items-center gap-1.5 px-2.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[13px] font-semibold text-[#141517] bg-[#F6F2E7] hover:border-[#CAA24B] shrink-0 cursor-pointer";

  const inputCls = isFooter
    ? "bg-transparent border-none outline-none flex-1 text-[13.5px] text-white placeholder:text-white/45 px-2.5 min-w-0"
    : isDark
    ? "flex-1 min-w-0 px-3.5 py-3 border-[1.5px] border-[#CAA24B]/35 rounded-[10px] text-[14px] text-white placeholder:text-white/50 bg-[#1A1B1D] outline-none focus:border-[#CAA24B]"
    : "flex-1 min-w-0 px-3.5 py-3 border-[1.5px] border-[#E2D9C5] rounded-[10px] text-[14px] text-[#141517] bg-white outline-none focus:border-[#CAA24B]";

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center ${isFooter ? "flex-1 min-w-0" : "gap-2 w-full"}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Selected country: ${selected.name} (${selected.dialCode})`}
        className={triggerCls}
      >
        <span
          className={`flag:${selected.code} shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.14)]`}
          style={{ "--CountryFlagIcon-height": "14px" } as React.CSSProperties}
          aria-hidden="true"
        />
        <span>{selected.dialCode}</span>
        <span className="text-[10px] opacity-70" aria-hidden="true">
          &#9662;
        </span>
      </button>

      <input
        type="tel"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="tel-national"
        maxLength={maxDigits}
        value={phone}
        onKeyDown={handleKeyDown}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder={dynamicPlaceholder}
        className={inputCls}
      />

      {open && (
        <div
          role="listbox"
          aria-label="Select country code"
          className={`absolute left-0 z-[70] w-[280px] sm:w-[300px] bg-white text-[#141517] border border-[#E2D9C5] rounded-xl shadow-[0_18px_42px_rgba(0,0,0,0.28)] overflow-hidden ${
            isFooter ? "bottom-full mb-2" : "top-full mt-1.5"
          }`}
        >
          <div className="p-2 border-b border-[#E2D9C5] bg-[#F6F2E7]">
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country or +code..."
              className="w-full px-3 py-2 text-[13px] bg-white border border-[#E2D9C5] rounded-lg outline-none focus:border-[#CAA24B] text-[#141517]"
            />
          </div>

          <div className="max-h-[240px] overflow-y-auto divide-y divide-[#F3EFE6]">
            {filteredCountries.length === 0 ? (
              <div className="px-3.5 py-4 text-[12.5px] text-[#6E6B62] text-center">
                No matching country found.
              </div>
            ) : (
              filteredCountries.map((c) => {
                const isActive = c.code === selected.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleSelectCountry(c.code)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#F6F2E7] font-bold text-[#111214]"
                        : "hover:bg-[#FAF8F3] text-[#141517]"
                    }`}
                  >
                    <span
                      className={`flag:${c.code} shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.14)]`}
                      style={
                        { "--CountryFlagIcon-height": "13px" } as React.CSSProperties
                      }
                      aria-hidden="true"
                    />
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="text-[12px] font-semibold text-[#6E6B62] shrink-0">
                      {c.dialCode}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
