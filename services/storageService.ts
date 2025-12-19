
import { Property } from '../types';
import { INITIAL_PROPERTIES } from '../constants';

const STORAGE_KEY = 'dalilak_properties';

export const getProperties = (): Property[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PROPERTIES));
    return INITIAL_PROPERTIES;
  }
  return JSON.parse(stored);
};

export const saveProperty = (property: Property): void => {
  const properties = getProperties();
  const updated = [property, ...properties];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteProperty = (id: string): void => {
  const properties = getProperties();
  const updated = properties.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
