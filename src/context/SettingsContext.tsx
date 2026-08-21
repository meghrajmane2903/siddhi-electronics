"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { BUSINESS_INFO } from '@/lib/servicesData';

export interface BusinessSettingsType {
  name: string;
  phone: string;
  formattedPhone: string;
  whatsapp: string;
  email: string;
  businessHours: string;
  serviceAreas: string[];
}

interface SettingsContextType {
  settings: BusinessSettingsType;
  updateSettingsState: (newSettings: Partial<any>) => void;
  refetchSettings: () => Promise<void>;
}

const defaultSettings: BusinessSettingsType = {
  name: BUSINESS_INFO.name,
  phone: BUSINESS_INFO.phone,
  formattedPhone: BUSINESS_INFO.formattedPhone,
  whatsapp: BUSINESS_INFO.whatsapp,
  email: BUSINESS_INFO.email,
  businessHours: BUSINESS_INFO.businessHours,
  serviceAreas: BUSINESS_INFO.serviceAreas,
};

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  updateSettingsState: () => {},
  refetchSettings: async () => {},
});

function parseServiceAreas(input: any): string[] {
  if (Array.isArray(input)) {
    return input.map(a => String(a).trim()).filter(Boolean);
  }
  if (typeof input === 'string') {
    return input.split(',').map(a => a.trim()).filter(Boolean);
  }
  return defaultSettings.serviceAreas;
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<BusinessSettingsType>(defaultSettings);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      if (data.success && data.settings) {
        const s = data.settings;
        const parsedAreas = parseServiceAreas(s.serviceAreas);
        const formattedPhone = s.phone ? s.phone.replace(/[^0-9+]/g, '') : defaultSettings.formattedPhone;

        setSettings({
          name: s.name || s.businessName || defaultSettings.name,
          phone: s.phone || defaultSettings.phone,
          formattedPhone: formattedPhone || defaultSettings.formattedPhone,
          whatsapp: s.whatsapp || defaultSettings.whatsapp,
          email: s.email || defaultSettings.email,
          businessHours: s.businessHours || defaultSettings.businessHours,
          serviceAreas: parsedAreas.length > 0 ? parsedAreas : defaultSettings.serviceAreas,
        });
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const updateSettingsState = (newSettings: Partial<any>) => {
    setSettings((prev) => {
      const parsedAreas = newSettings.serviceAreas !== undefined 
        ? parseServiceAreas(newSettings.serviceAreas)
        : prev.serviceAreas;

      return {
        ...prev,
        ...newSettings,
        formattedPhone: newSettings.phone ? newSettings.phone.replace(/[^0-9+]/g, '') : prev.formattedPhone,
        serviceAreas: parsedAreas.length > 0 ? parsedAreas : prev.serviceAreas,
      };
    });
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettingsState, refetchSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useBusinessSettings() {
  return useContext(SettingsContext);
}
