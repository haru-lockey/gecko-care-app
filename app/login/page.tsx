'use client';

import { useActionState } from 'react';
import { login, type LoginState } from './actions';

const INITIAL: LoginState = { error: null };

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(
    login,
    INITIAL,
  );

  const hasError = Boolean(state.error);

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      {/* ── Card ─────────────────────────────────────────────────── */}
      <div
        className="anim-fade-in-up"
        style={{
          width: '100%',
          maxWidth: 380,
          background: '#132215',
          border: '1px solid rgba(200,164,116,0.1)',
          borderRadius: 16,
          padding: '44px 36px 40px',
        }}
      >
        {/* Eye-catch label */}
        <p
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#7a6040',
            textAlign: 'center',
            marginBottom: 14,
          }}
        >
          Care Journal
        </p>

        {/* Title */}
        <h1
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '2.2rem',
            fontWeight: 700,
            color: '#ddd0b4',
            textAlign: 'center',
            lineHeight: 1.1,
            marginBottom: 6,
          }}
        >
          Gecko Care
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'var(--font-lora)',
            fontSize: '0.85rem',
            fontStyle: 'italic',
            color: '#728a78',
            textAlign: 'center',
            marginBottom: 28,
          }}
        >
          ヤモリのお世話記録帳
        </p>

        {/* Divider */}
        <div className="divider-gold" style={{ marginBottom: 28 }} />

        {/* Form */}
        <form
          action={formAction}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {/* Password field */}
          <div>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                fontFamily: 'var(--font-playfair)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#7a6040',
                marginBottom: 8,
              }}
            >
              パスワード
            </label>

            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              autoFocus
              style={{
                width: '100%',
                background: hasError ? 'rgba(192,88,64,0.07)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${hasError ? 'rgba(192,88,64,0.45)' : 'rgba(200,164,116,0.18)'}`,
                borderRadius: 8,
                padding: '12px 14px',
                color: '#ddd0b4',
                fontFamily: 'var(--font-lora)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.18s ease, background 0.18s ease',
                boxSizing: 'border-box',
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = 'rgba(200,164,116,0.55)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = hasError
                  ? 'rgba(192,88,64,0.45)'
                  : 'rgba(200,164,116,0.18)';
                e.currentTarget.style.background = hasError
                  ? 'rgba(192,88,64,0.07)'
                  : 'rgba(255,255,255,0.04)';
              }}
            />
          </div>

          {/* Error message */}
          {hasError && (
            <p
              className="anim-fade-in"
              style={{
                fontFamily: 'var(--font-lora)',
                fontSize: '0.82rem',
                color: '#c05840',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                margin: '-4px 0',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M7 4.5v3" stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round"/>
                <circle cx="7" cy="9.5" r="0.7" fill="currentColor"/>
              </svg>
              {state.error}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={isPending}
            className="feed-btn"
            style={{
              marginTop: 8,
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 9,
              padding: '13px 24px',
              borderRadius: 99,
              border: 'none',
              background: isPending
                ? 'rgba(200,164,116,0.35)'
                : 'linear-gradient(135deg, #c8a474 0%, #e0c090 60%, #c8a474 100%)',
              color: '#0b1a0e',
              fontFamily: 'var(--font-playfair)',
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: '0.02em',
              opacity: isPending ? 0.7 : 1,
              cursor: isPending ? 'not-allowed' : 'pointer',
            }}
          >
            {isPending ? (
              <>
                <svg
                  className="anim-spin"
                  width="16" height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor"
                          strokeWidth="2" strokeDasharray="24 8" opacity="0.7"/>
                </svg>
                ログイン中...
              </>
            ) : (
              'ログイン'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
