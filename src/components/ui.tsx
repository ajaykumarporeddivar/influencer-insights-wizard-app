'use client';

import { clsx } from 'clsx';
import { merge } from 'tailwind-merge';
import { Icon } from 'lucide-react';

const cn = (...inputs: (string | undefined)[]) => {
  return merge(...inputs.filter(Boolean));
};

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  href?: string;
}

const Button = ({
  variant,
  size,
  loading,
  disabled,
  onClick,
  children,
  className,
  href,
}: ButtonProps) => {
  const buttonClass = cn(
    'inline-block rounded-md',
    {
      'bg-primary text-white': variant === 'primary',
      'bg-secondary text-white': variant === 'secondary',
      'bg-transparent border-primary text-primary': variant === 'outline',
      'bg-transparent text-primary': variant === 'ghost',
    },
    {
      'px-2 py-1 text-xs': size === 'sm',
      'px-4 py-2 text-sm': size === 'md',
      'px-6 py-3 text-lg': size === 'lg',
    },
    {
      'cursor-not-allowed opacity-50': disabled,
    },
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
        onClick={loading ? undefined : onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={buttonClass}
      onClick={loading ? undefined : onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
}

const Card = ({ children }: CardProps) => {
  return (
    <div className="bg-white rounded-md shadow-md p-4">
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
}

const CardHeader = ({ children }: CardHeaderProps) => {
  return (
    <div className="mb-4">
      {children}
    </div>
  );
};

interface CardTitleProps {
  children: React.ReactNode;
}

const CardTitle = ({ children }: CardTitleProps) => {
  return (
    <h2 className="text-lg font-bold mb-2">
      {children}
    </h2>
  );
};

interface CardContentProps {
  children: React.ReactNode;
}

const CardContent = ({ children }: CardContentProps) => {
  return (
    <div className="mb-4">
      {children}
    </div>
  );
};

interface CardFooterProps {
  children: React.ReactNode;
}

const CardFooter = ({ children }: CardFooterProps) => {
  return (
    <div className="mt-4">
      {children}
    </div>
  );
};

interface BadgeProps {
  variant: 'default' | 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
}

const Badge = ({ variant, children }: BadgeProps) => {
  const badgeClass = cn(
    'inline-block rounded-md py-1 px-2 text-xs',
    {
      'bg-primary text-white': variant === 'default',
      'bg-success text-white': variant === 'success',
      'bg-warning text-white': variant === 'warning',
      'bg-error text-white': variant === 'error',
      'bg-info text-white': variant === 'info',
    }
  );

  return (
    <span className={badgeClass}>
      {children}
    </span>
  );
};

interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type: 'text' | 'email' | 'password';
  icon?: React.ReactNode;
}

const Input = ({
  label,
  placeholder,
  value,
  onChange,
  error,
  type,
  icon,
}: InputProps) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-bold mb-2">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-0 top-0 ml-3 mt-2">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            'block w-full pl-10 text-sm rounded-md',
            {
              'border-red-500': error,
            }
          )}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {error && (
        <div className="text-red-500 text-xs mt-2">
          {error}
        </div>
      )}
    </div>
  );
};

const Spinner = () => {
  return (
    <svg
      className="animate-spin h-5 w-5 mr-3 border-4 border-gray-200 rounded-full border-t-gray-600"
      viewBox="0 0 24 24"
    />
  );
};

interface AvatarProps {
  name: string;
  size: 'sm' | 'md' | 'lg';
  bg: string;
}

const Avatar = ({ name, size, bg }: AvatarProps) => {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full',
        {
          'w-6 h-6': size === 'sm',
          'w-8 h-8': size === 'md',
          'w-10 h-10': size === 'lg',
        },
        `bg-${bg}`
      )}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal = ({ open, onClose, title, children }: ModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 bottom-0 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-md p-4 shadow-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold mb-2">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}

const StatCard = ({ title, value, change, changeType, icon }: StatCardProps) => {
  return (
    <div className="bg-white rounded-md shadow-md p-4">
      <div className="flex items-center mb-2">
        {icon}
        <h2 className="text-lg font-bold ml-2">
          {title}
        </h2>
      </div>
      <div className="flex items-center mb-2">
        <span className="text-lg font-bold">
          {value}
        </span>
        <span
          className={cn(
            'ml-2 text-sm',
            {
              'text-green-500': changeType === 'up',
              'text-red-500': changeType === 'down',
              'text-gray-500': changeType === 'neutral',
            }
          )}
        >
          {change}
        </span>
      </div>
    </div>
  );
};

export {
  cn,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Badge,
  Input,
  Spinner,
  Avatar,
  Modal,
  StatCard,
};