'use client';

import { logout } from '@/app/login/actions';

export default function LogoutBtn() {
  return (
    <form action={logout}>
      <button
        type="submit"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'var(--font-lora)',
          fontSize: '0.78rem',
          color: '#728a78',
          padding: '2px 0',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          transition: 'color 0.15s ease',
        }}
        onMouseOver={e => ((e.currentTarget as HTMLButtonElement).style.color = '#c8a474')}
        onMouseOut={e  => ((e.currentTarget as HTMLButtonElement).style.color = '#728a78')}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M5 2H2a1 1 0 00-1 1v6a1 1 0 001 1h3M8 8.5l2.5-2.5L8 3.5M10.5 6H4.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        ログアウト
      </button>
    </form>
  );
}
