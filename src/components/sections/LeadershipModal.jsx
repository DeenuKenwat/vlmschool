import React from 'react';
import { Modal } from '@/components/ui/Primitives';
import { SchoolCrest } from '@/components/ui/SchoolCrest';

export function LeadershipModal({ message, onClose }) {
  return (
    <Modal
      open={Boolean(message)}
      onClose={onClose}
      title={message?.name || 'Leadership Message'}
      maxWidth="max-w-2xl"
    >
      {message && (
        <div>
          <div className="flex items-center gap-4 border-b border-ivory-200 pb-4">
            {message.photo_url ? (
              <img
                src={message.photo_url}
                alt={message.name}
                className="h-16 w-16 rounded-full object-cover border-2 border-gold-300"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-1 ring-gold-300">
                <SchoolCrest className="h-14 w-14" />
              </div>
            )}
            <div>
              <h4 className="font-serif text-xl font-semibold text-ink-900">{message.name}</h4>
              <p className="text-sm text-gold-700 font-medium">{message.designation}</p>
              {message.qualification && (
                <p className="text-xs text-ink-500 mt-0.5">{message.qualification}</p>
              )}
            </div>
          </div>
          <blockquote className="mt-5 rounded-xl bg-ivory-100 border-l-4 border-gold-500 p-4 font-serif italic text-[16px] leading-relaxed text-forest-900">
            “{message.short_quote}”
          </blockquote>
          <div className="mt-5 space-y-3 text-[14.5px] leading-relaxed text-ink-700 whitespace-pre-line">
            {message.full_message}
          </div>
        </div>
      )}
    </Modal>
  );
}
