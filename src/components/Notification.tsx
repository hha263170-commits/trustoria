/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export default function Notification({ message, type, onClose }: NotificationProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div id="toast-notification-container" className="fixed bottom-6 right-6 z-50 max-w-sm w-full pointer-events-auto">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.95 }}
        className={`flex items-start p-4 rounded-xl shadow-xl border ${
          type === 'success'
            ? 'bg-white border-gold-200 text-neutral-800'
            : 'bg-red-50 border-red-200 text-red-900'
        }`}
      >
        <div className="flex-shrink-0 mr-3">
          {type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 text-gold-400" />
          ) : (
            <AlertCircle className="h-5 w-5 text-red-500" />
          )}
        </div>
        <div className="flex-1 pt-0.5">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button
            id="close-notification-btn"
            type="button"
            onClick={onClose}
            className="inline-flex rounded-md text-neutral-400 hover:text-neutral-500 focus:outline-none"
          >
            <span className="sr-only">Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
