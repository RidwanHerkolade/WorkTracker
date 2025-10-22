import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Plus, Trash2, TrendingUp, Clock, CheckCircle2, Bell, X } from 'lucide-react';

// Notification Component
const Notification = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-green-500/90' : type === 'encouragement' ? 'bg-yellow-500/90' : 'bg-indigo-500/90';

  return (
    <div className={`fixed top-4 right-4 ${bgColor} backdrop-blur-xl text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/30 z-50 max-w-sm animate-slide-in`}>
      <div className="flex items-start gap-3">
        <Bell className="flex-shrink-0 mt-1" size={20} />
        <p className="flex-1 font-medium">{message}</p>
        <button onClick={onClose} className="flex-shrink-0 hover:bg-white/20 rounded-lg p-1 transition-all">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default Notification;
