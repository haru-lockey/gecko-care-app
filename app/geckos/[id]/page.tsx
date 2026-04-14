import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import UpdateBtn from '@/components/UpdateBtn';

// ── Helpers ─────────────────────────────────────────────────────────────────

function getDaysSince(date: Date): number {
  return Math.floor((Date.now() - date.getTime()) / 86_400_000);
}

function formatJa(date: Date): string {
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ── Page ────────────────────────────────────────────────────────────────────

export default async function GeckoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const gecko = await prisma.gecko.findUnique({ where: { id: parseInt(id) } });

  if (!gecko) notFound();

  const daysSince  = getDaysSince(gecko.lastFedDate);
  const daysUntil  = gecko.feedingInterval - daysSince;
  const isOverdue  = daysUntil < 0;
  const isSoon     = !isOverdue && daysUntil <= 1;

  // Clamp progress between 0 and 1.3 (overfill for overdue visual)
  const rawProgress  = daysSince / gecko.feedingInterval;
  const barProgress  = Math.min(rawProgress, 1);
  const barPercent   = Math.round(barProgress * 100);

  const accentColor  = isOverdue ? '#c05840' : isSoon ? '#d4a840' : '#52b870';
  const accentBg     = isOverdue ? 'rgba(192,88,64,0.13)'  : isSoon ? 'rgba(212,168,64,0.13)' : 'rgba(82,184,112,0.13)';

  const statusLabel  = isOverdue
    ? `${Math.abs(daysUntil)}日超過しています`
    : daysUntil === 0
    ? '今日が給餌日です'
    : daysUntil === 1
    ? '明日が給餌日です'
    : `あと${daysUntil}日`;

  const lastFedLabel = daysSince === 0 ? '今日' : daysSince === 1 ? '昨日' : `${daysSince}日前`;

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>

      {/* ── Nav ──────────────────────────────────────────────────────── */}
      <nav
        className="anim-fade-in"
        style={{ maxWidth: 580, margin: '0 auto', padding: '36px 32px 0' }}
      >
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-lora)',
            fontSize: '0.875rem',
            color: '#728a78',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            transition: 'color 0.15s ease',
          }}
          onMouseOver={undefined}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          一覧に戻る
        </Link>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <header
        className="anim-fade-in-up"
        style={{
          maxWidth: 580,
          margin: '0 auto',
          padding: '32px 32px 28px',
          animationDelay: '0.05s',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#7a6040',
            marginBottom: 12,
          }}
        >
          No.{String(gecko.id).padStart(3, '0')}
        </p>

        <h1
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.4rem, 9vw, 3.4rem)',
            fontWeight: 700,
            color: '#ddd0b4',
            lineHeight: 1.1,
            marginBottom: 0,
          }}
        >
          {gecko.name}
        </h1>

        <div className="divider-gold" style={{ marginTop: 22 }} />
      </header>

      {/* ── Main content ─────────────────────────────────────────────── */}
      <main
        style={{
          maxWidth: 580,
          margin: '0 auto',
          padding: '0 32px 80px',
        }}
      >

        {/* ── Feeding status card ─────────────────────────────────── */}
        <div
          className="anim-fade-in-up"
          style={{
            background: '#132215',
            border: '1px solid rgba(200,164,116,0.1)',
            borderRadius: 14,
            padding: '28px 28px 32px',
            marginBottom: 12,
            animationDelay: '0.1s',
          }}
        >

          {/* Section label */}
          <p
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: '0.68rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#7a6040',
              marginBottom: 20,
            }}
          >
            給餌記録
          </p>

          {/* Last fed — big display */}
          <div style={{ marginBottom: 24 }}>
            <p
              style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(2rem, 7vw, 2.8rem)',
                fontWeight: 700,
                color: '#ddd0b4',
                lineHeight: 1.1,
                marginBottom: 4,
              }}
            >
              {lastFedLabel}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-lora)',
                fontSize: '0.85rem',
                fontStyle: 'italic',
                color: '#728a78',
              }}
            >
              最終給餌: {formatJa(gecko.lastFedDate)}
            </p>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: 22 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}
            >
              <span style={{ fontFamily: 'var(--font-lora)', fontSize: '0.75rem', color: '#728a78' }}>
                給餌日
              </span>
              <span style={{ fontFamily: 'var(--font-lora)', fontSize: '0.75rem', color: '#728a78' }}>
                次回 ({gecko.feedingInterval}日後)
              </span>
            </div>

            {/* Track */}
            <div
              style={{
                position: 'relative',
                height: 6,
                borderRadius: 99,
                background: 'rgba(255,255,255,0.055)',
                overflow: 'hidden',
              }}
            >
              {/* Fill */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: '100%',
                  width: `${barPercent}%`,
                  borderRadius: 99,
                  background: isOverdue
                    ? `linear-gradient(90deg, rgba(82,184,112,0.5), ${accentColor})`
                    : `linear-gradient(90deg, rgba(82,184,112,0.7), ${accentColor})`,
                  transition: 'width 0.6s ease',
                }}
              />
            </div>
          </div>

          {/* Status badge */}
          <div style={{ marginBottom: 28 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontFamily: 'var(--font-lora)',
                fontSize: '0.82rem',
                padding: '5px 14px',
                borderRadius: 99,
                background: accentBg,
                color: accentColor,
                border: `1px solid ${accentColor}30`,
              }}
            >
              {/* Pulsing dot */}
              <span
                className={isOverdue || isSoon ? 'anim-pulse-glow' : ''}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: accentColor,
                  flexShrink: 0,
                }}
              />
              {statusLabel}
            </span>
          </div>

          {/* Update button */}
          <UpdateBtn id={gecko.id} />
        </div>

        {/* ── Meta card ───────────────────────────────────────────── */}
        <div
          className="anim-fade-in-up"
          style={{
            background: '#0f1d12',
            border: '1px solid rgba(200,164,116,0.07)',
            borderRadius: 12,
            padding: '20px 24px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px 24px',
            animationDelay: '0.15s',
          }}
        >
          {[
            { label: '給餌間隔',    value: `${gecko.feedingInterval}日` },
            { label: '登録日',      value: formatJa(gecko.createdAt)     },
            { label: '最終更新',    value: formatJa(gecko.updatedAt)     },
          ].map(({ label, value }) => (
            <div key={label}>
              <p
                style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#7a6040',
                  marginBottom: 4,
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-lora)',
                  fontSize: '0.92rem',
                  color: '#ddd0b4',
                }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
