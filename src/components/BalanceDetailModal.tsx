import React, { useEffect } from 'react';
import { X, ChevronRight } from 'lucide-react';

export interface BalanceRow {
  key: string;
  label: string;
  initial: string;
  amount: number;
}

interface BalanceDetailModalProps {
  isOpen: boolean;
  type: 'receivable' | 'payable';
  subtitle: string;
  rows: BalanceRow[];
  onSelectRow?: (key: string) => void;
  onClose: () => void;
}

export default function BalanceDetailModal({ isOpen, type, subtitle, rows, onSelectRow, onClose }: BalanceDetailModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isReceivable = type === 'receivable';
  const title = isReceivable ? '應收款項' : '應付款項';
  const emptyText = isReceivable ? '目前沒有待收款項' : '目前沒有待付款項';
  const total = rows.reduce((sum, r) => sum + r.amount, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#3A342E]/50 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="balance-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#C3D3DE]/40 overflow-hidden flex flex-col font-sans animate-in zoom-in-95 duration-150"
      >
        <div className="px-6 py-4 bg-[#FAF7EE] border-b border-[#C3D3DE]/30 flex items-center justify-between">
          <div>
            <h2 id="balance-modal-title" className="text-base font-bold text-[#3A342E] leading-tight">{title}</h2>
            <p className="text-xs text-[#5C6873] mt-1">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉"
            className="w-8 h-8 rounded-full text-slate-500 hover:text-[#3A342E] hover:bg-[#C3D3DE]/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-6 py-2">
          {rows.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5C6873]">{emptyText}</p>
          ) : (
            <ul className="divide-y divide-[#C3D3DE]/30">
              {rows.map((row) => (
                <li key={row.key}>
                  <button
                    type="button"
                    onClick={() => onSelectRow?.(row.key)}
                    disabled={!onSelectRow}
                    className="w-full flex items-center justify-between gap-2 py-3.5 text-left rounded-lg transition-colors enabled:cursor-pointer enabled:hover:bg-[#FAF7EE]/70"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#FAF7EE] border border-[#C3D3DE]/50 text-[#3A342E] text-sm font-bold flex items-center justify-center shrink-0">
                        {row.initial}
                      </span>
                      <span className="text-sm font-semibold text-[#3A342E] truncate">{row.label}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-base font-bold text-[#3A342E] tabular-nums">NT${row.amount.toLocaleString()}</span>
                      {onSelectRow && <ChevronRight size={16} className="text-[#74818E]" />}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {rows.length > 0 && (
          <div className="px-6 py-4 bg-[#FAF7EE] border-t border-[#C3D3DE]/30 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#5C6873]">合計</span>
            <span className="text-lg font-extrabold text-[#3A342E] tabular-nums">NT${total.toLocaleString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
