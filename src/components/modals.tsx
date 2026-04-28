'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui';
import { clsx } from 'clsx';
import { lucideReact } from 'lucide-react';
import data from '@/lib/data';

interface EntityDetailModalProps {
  item: any;
  open: boolean;
  onClose: () => void;
}

const EntityDetailModal = ({ item, open, onClose }: EntityDetailModalProps) => {
  return (
    <Modal open={open} onClose={onClose} title="Influencer Details">
      <div className={clsx('space-y-4', 'max-w-md', 'mx-auto', 'p-4', 'bg-white', 'rounded', 'shadow')}>
        <div className={clsx('flex', 'justify-between', 'items-center')}>
          <h2 className={clsx('text-lg', 'font-bold')}>Name:</h2>
          <p className={clsx('text-gray-600')}>{item.name}</p>
        </div>
        <div className={clsx('flex', 'justify-between', 'items-center')}>
          <h2 className={clsx('text-lg', 'font-bold')}>Email:</h2>
          <p className={clsx('text-gray-600')}>{item.email}</p>
        </div>
        <div className={clsx('flex', 'justify-between', 'items-center')}>
          <h2 className={clsx('text-lg', 'font-bold')}>Phone Number:</h2>
          <p className={clsx('text-gray-600')}>{item.phoneNumber}</p>
        </div>
        <div className={clsx('flex', 'justify-between', 'items-center')}>
          <h2 className={clsx('text-lg', 'font-bold')}>Social Media:</h2>
          <p className={clsx('text-gray-600')}>{item.socialMedia}</p>
        </div>
        <div className={clsx('flex', 'justify-between', 'items-center')}>
          <button
            className={clsx('bg-green-500', 'text-white', 'px-4', 'py-2', 'rounded')}
            onClick={() => console.log('Approved')}
          >
            Approve
          </button>
          <button
            className={clsx('bg-red-500', 'text-white', 'px-4', 'py-2', 'rounded')}
            onClick={() => console.log('Rejected')}
          >
            Reject
          </button>
          <button
            className={clsx('bg-gray-500', 'text-white', 'px-4', 'py-2', 'rounded')}
            onClick={() => console.log('Archived')}
          >
            Archive
          </button>
        </div>
      </div>
    </Modal>
  );
};

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  variant: 'danger' | 'info';
}

const ConfirmModal = ({ open, onClose, title, message, onConfirm, variant }: ConfirmModalProps) => {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className={clsx('space-y-4', 'max-w-md', 'mx-auto', 'p-4', 'bg-white', 'rounded', 'shadow')}>
        <p className={clsx('text-gray-600')}>{message}</p>
        <div className={clsx('flex', 'justify-between', 'items-center')}>
          {variant === 'danger' ? (
            <button
              className={clsx('bg-red-500', 'text-white', 'px-4', 'py-2', 'rounded')}
              onClick={onConfirm}
            >
              Confirm
            </button>
          ) : (
            <button
              className={clsx('bg-green-500', 'text-white', 'px-4', 'py-2', 'rounded')}
              onClick={onConfirm}
            >
              Confirm
            </button>
          )}
          <button
            className={clsx('bg-gray-500', 'text-white', 'px-4', 'py-2', 'rounded')}
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};

export { EntityDetailModal, ConfirmModal };