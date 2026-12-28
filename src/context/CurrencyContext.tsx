import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useSiteData } from './SiteDataContext';

export type CurrencyCode = 'USD' | 'KES' | 'EUR';

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromUsd: number;
  roundTo: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', label: 'USD ($)', rateFromUsd: 1, roundTo: 1 },
  KES: { code: 'KES', symbol: 'KSh ', label: 'KES (KSh)', rateFromUsd: 129, roundTo: 100 },
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)', rateFromUsd: 0.92, roundTo: 5 },
};

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  convertFromUsd: (usdAmount: number) => number;
  formatPrice: (usdAmount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

const STORAGE_KEY = 'awili_currency';

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const { settings } = useSiteData();
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window === 'undefined') return 'USD';
    const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    return saved && saved in CURRENCIES ? saved : 'USD';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // ignore storage errors
    }
  }, [currency]);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
  };

  const convertFromUsd = (usdAmount: number): number => {
    const cfg = CURRENCIES[currency];
    if (cfg.code === 'USD') return Math.round(usdAmount);
    const liveRate =
      cfg.code === 'KES'
        ? settings.kesRateFromUsd || cfg.rateFromUsd
        : cfg.code === 'EUR'
          ? settings.eurRateFromUsd || cfg.rateFromUsd
          : cfg.rateFromUsd;
    const raw = usdAmount * liveRate;
    return Math.round(raw / cfg.roundTo) * cfg.roundTo;
  };

  const formatPrice = (usdAmount: number): string => {
    const cfg = CURRENCIES[currency];
    const amount = convertFromUsd(usdAmount);
    return `${cfg.symbol}${amount.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convertFromUsd, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: 'USD',
      setCurrency: () => {},
      convertFromUsd: (v) => Math.round(v),
      formatPrice: (v) => `$${Math.round(v).toLocaleString()}`,
    };
  }
  return ctx;
}
