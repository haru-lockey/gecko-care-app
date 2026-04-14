'use client';

import { useState, useTransition } from 'react';
import updateData from '@/app/actions';

export default function UpdateBtn({ id }: { id: number }) {
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleClick = () => {
    startTransition(async () => {
      const result = await updateData(id);
      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2800);
      }
    });
  };

  /* ── Success state ────────────────────────────────────────────────── */
  if (showSuccess) {
    return (
      <div
        className="anim-fade-in"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          padding: '14px 28px',
          borderRadius: 99,
          background: 'rgba(82,184,112,0.12)',
          border: '1px solid rgba(82,184,112,0.35)',
          color: '#52b870',
          fontFamily: 'var(--font-lora)',
          fontSize: '1rem',
          width: '100%',
        }}
      >
        {/* Animated check circle */}
        <svg
          className="anim-check-pop"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
        >
          <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7 11l3 3 5-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        記録しました
      </div>
    );
  }

  /* ── Default / Loading state ───────────────────────────────────────── */
  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="feed-btn"
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '15px 28px',
        borderRadius: 99,
        border: 'none',
        background: isPending
          ? 'rgba(200,164,116,0.35)'
          : 'linear-gradient(135deg, #c8a474 0%, #e0c090 60%, #c8a474 100%)',
        backgroundSize: '200% auto',
        color: '#0b1a0e',
        fontFamily: 'var(--font-playfair)',
        fontSize: '1.05rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        opacity: isPending ? 0.7 : 1,
      }}
    >
      {isPending ? (
        <>
          {/* Spinner */}
          <svg
            className="anim-spin"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <circle
              cx="9" cy="9" r="7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="28 10"
              opacity="0.7"
            />
          </svg>
          記録中...
        </>
      ) : (
        <>
          {/* Leaf icon */}
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
            <path
              d="M2 15c3-4 5-8 11-11C10 4 6 7 4 13"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          今日給餌した！
        </>
      )}
    </button>
  );
}
