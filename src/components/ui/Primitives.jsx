import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Component = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-forest-800 text-white hover:bg-forest-900 active:scale-[0.98] shadow-soft border border-forest-800',
    gold:
      'bg-gold-400 text-forest-950 hover:bg-gold-300 active:scale-[0.98] font-semibold border border-gold-400',
    outline:
      'bg-white text-forest-900 border border-forest-800/30 hover:border-forest-800 hover:bg-ivory-100 active:scale-[0.98]',
    'outline-light':
      'bg-transparent text-white border border-white/30 hover:border-gold-400 hover:text-gold-300 active:scale-[0.98]',
    ghost: 'bg-transparent text-forest-900 hover:bg-ivory-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 border border-red-600',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
    lg: 'px-6 py-3 text-sm rounded-lg gap-2',
  };

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-55',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-ivory-200 text-ink-700 border-ivory-300',
    forest: 'bg-forest-50 text-forest-800 border-forest-100',
    gold: 'bg-gold-100 text-gold-700 border-gold-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    danger: 'bg-red-50 text-red-700 border-red-200',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-tight',
        variants[variant] ?? variants.default,
        className
      )}
    >
      {children}
    </span>
  );
}

export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-ivory-300 bg-ivory-100 shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-2 text-[11px] font-semibold uppercase tracking-[0.18em]',
            light ? 'text-gold-300' : 'text-gold-600'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-serif text-[28px] leading-[1.15] tracking-[-0.015em] sm:text-[36px] lg:text-[40px]',
          light ? 'text-white' : 'text-ink-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-3 text-[15px] leading-relaxed',
            light ? 'text-white/75' : 'text-ink-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Modal({ open, onClose, title, children, maxWidth = 'max-w-2xl', className = '' }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const modalNode = (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-forest-950/60 backdrop-blur-[2px]"
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-panel',
              maxWidth,
              className
            )}
          >
            {title && (
              <div className="flex items-center justify-between border-b border-ivory-200 px-6 py-4">
                <h3 className="font-serif text-xl text-ink-900">{title}</h3>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-ink-500 transition-colors hover:bg-ivory-100 hover:text-ink-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
            <div className="overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
}

export function Drawer({ open, onClose, title, children, side = 'right', id }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const offset = side === 'left' ? '-100%' : '100%';

  const drawerNode = (
    <AnimatePresence>
      {open && (
        <div
          id={id}
          className="fixed inset-0 z-[70] flex"
          role="dialog"
          aria-modal="true"
          aria-label={typeof title === 'string' ? title : 'Navigation menu'}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-forest-950/60 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={reduce ? false : { x: offset }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: offset }}
            transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}
            className={cn(
              'relative z-10 flex h-full max-h-[100dvh] w-80 max-w-[86vw] flex-col bg-white shadow-2xl',
              side === 'right' ? 'ml-auto' : 'mr-auto'
            )}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-ivory-200 px-5 py-4">
              <div className="font-serif text-lg font-semibold text-forest-900">{title}</div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ivory-200 text-ink-700 hover:bg-ivory-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain p-5 pb-8">{children}</div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(drawerNode, document.body) : drawerNode;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  message = 'Are you sure you want to delete this item? This action cannot be undone.',
  confirmLabel = 'Delete',
  loading = false,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <p className="text-sm leading-relaxed text-ink-600">{message}</p>
      </div>
      <div className="mt-6 flex items-center justify-end gap-3">
        <Button variant="outline" size="sm" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant="danger" size="sm" onClick={onConfirm} disabled={loading}>
          {loading ? 'Processing...' : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

export function Lightbox({ item, items = [], onClose, onNavigate }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowRight' && items.length > 1) onNavigate?.(1);
      if (e.key === 'ArrowLeft' && items.length > 1) onNavigate?.(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, items.length, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
      >
        <X className="h-6 w-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate?.(-1);
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate?.(1);
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-forest-950"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.media_url || item.thumbnail_url}
          alt={item.title}
          className="max-h-[72vh] w-full object-contain bg-black"
        />
        <div className="p-4 text-white">
          <h4 className="font-serif text-lg">{item.title}</h4>
          {item.caption && <p className="mt-1 text-sm text-white/75">{item.caption}</p>}
        </div>
      </div>
    </div>
  );
}

export function Skeleton({ className = '' }) {
  return <div className={cn('animate-pulse rounded-lg bg-ivory-200', className)} />;
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ivory-300 bg-ivory-50 px-6 py-12 text-center">
      {Icon && (
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h4 className="font-serif text-lg text-ink-900">{title}</h4>
      {description && <p className="mt-1 max-w-md text-sm text-ink-600">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
