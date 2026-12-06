import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import { Check, Copy, X } from 'lucide-react';

export default function CustomizeQrModal({
  toName,
  fromName,
  onUpdateNames,
  onClose,
}) {
  const [draftTo, setDraftTo] = useState(toName);
  const [draftFrom, setDraftFrom] = useState(fromName);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(
          draftTo.trim() || 'Mia'
        )}&from=${encodeURIComponent(draftFrom.trim() || 'Alex')}`
      : '';

  // Render a heart-styled pink QR code onto canvas (inspired by the intro of the video!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !shareUrl) return;
    QRCode.toCanvas(
      canvas,
      shareUrl,
      {
        width: 170,
        margin: 1,
        color: {
          dark: '#d9285b',
          light: '#fffaf9',
        },
      },
      () => {}
    );
  }, [shareUrl]);

  const handleSave = (e) => {
    e.preventDefault();
    const cleanTo = draftTo.trim() || 'Mia';
    const cleanFrom = draftFrom.trim() || 'Alex';
    onUpdateNames(cleanTo, cleanFrom);
    if (typeof window !== 'undefined') {
      const nextUrl = `${window.location.pathname}?to=${encodeURIComponent(
        cleanTo
      )}&from=${encodeURIComponent(cleanFrom)}`;
      window.history.replaceState({}, '', nextUrl);
    }
    onClose();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#32121c]/45 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[350px] rounded-3xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-lg font-bold text-[#2c1821]">
            Personalize & Share 💌
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fdebf0] text-[#d9386a]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-[#8d6473] uppercase mb-1">
                To Name
              </label>
              <input
                type="text"
                maxLength={24}
                value={draftTo}
                onChange={(e) => setDraftTo(e.target.value)}
                placeholder="Mia"
                className="w-full rounded-xl border border-[#ebd7de] px-3 py-2 text-sm text-[#2c1821] focus:border-[#d9386a] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-[#8d6473] uppercase mb-1">
                From Name
              </label>
              <input
                type="text"
                maxLength={24}
                value={draftFrom}
                onChange={(e) => setDraftFrom(e.target.value)}
                placeholder="Alex"
                className="w-full rounded-xl border border-[#ebd7de] px-3 py-2 text-sm text-[#2c1821] focus:border-[#d9386a] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-[#fff7f9] p-4 border border-[#f5dde4]">
            <canvas ref={canvasRef} className="rounded-xl shadow-sm" />
            <p className="mt-2 text-[11px] font-medium text-[#8d6473]">
              Scan QR or copy link to invite {draftTo.trim() || 'Mia'}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#fdebf0] px-3.5 py-1.5 text-xs font-semibold text-[#c92858] hover:bg-[#fad8e2]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Link Copied!' : 'Copy Invite Link'}
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-b from-[#ea4f7d] to-[#d42d5e] py-2.5 text-sm font-bold text-white shadow-md"
          >
            Apply Names
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
