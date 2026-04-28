'use client';

import { useState, useEffect } from 'react';

interface LocalStorage<T> {
  value: T;
  setValue: (v: T) => void;
}

const useLocalStorage = <T>(key: string, initial: T): LocalStorage<T> => {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue ? JSON.parse(storedValue) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);

  return { value, setValue };
};

interface FilterState {
  filtered: any[];
  search: string;
  setSearch: (search: string) => void;
  status: string;
  setStatus: (status: string) => void;
}

const useFilter = (items: any[], fields: string[]) => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const filtered = items.filter((item: any) => {
    return fields.some((field) => item[field].toString().toLowerCase().includes(search.toLowerCase()));
  });

  const filteredStatus = filtered.filter((item: any) => item.status.includes(status));

  return {
    filtered: filteredStatus,
    search,
    setSearch,
    status,
    setStatus,
  };
};

interface ModalState {
  open: boolean;
  close: () => void;
  isOpen: boolean;
  activeItem: any;
  setActiveItem: (item: any) => void;
}

const useModal = () => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);

  const close = () => {
    setOpen(false);
    setActiveItem(null);
  };

  const handleOpen = (item: any) => {
    setOpen(true);
    setActiveItem(item);
  };

  return {
    open,
    close,
    isOpen: open,
    activeItem,
    setActiveItem: handleOpen,
  };
};

interface ToastState {
  toast: boolean;
  showToast: (msg: string, type: string) => void;
}

const useDemoToast = () => {
  const [toast, setToast] = useState(false);

  const showToast = (msg: string, type: string) => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return {
    toast,
    showToast,
  };
};

export { useLocalStorage, useFilter, useModal, useDemoToast };