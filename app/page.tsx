import prisma from '@/lib/prisma';
import Link from 'next/link';
import LogoutBtn from '@/components/LogoutBtn';

// ── Status helpers ──────────────────────────────────────────────────────────

type FeedStatus = 'good' | 'soon' | 'overdue';

function getFeedingStatus(lastFedDate: Date, feedingInterval: number): {
  status: FeedStatus;
  daysSince: number;
  daysUntil: number;
  label: string;
} {
  const daysSince = Math.floor((Date.now() - lastFedDate.getTime()) / 86_400_000);
  const daysUntil = feedingInterval - daysSince;

  if (daysUntil > 1)  return { status: 'good',    daysSince, daysUntil,          label: `あと${daysUntil}日` };
  if (daysUntil >= 0) return { status: 'soon',    daysSince, daysUntil,          label: daysUntil === 0 ? '今日' : '明日' };
  return              { status: 'overdue', daysSince, daysUntil: Math.abs(daysUntil), label: `${Math.abs(daysUntil)}日超過` };
}

const STATUS_STYLE: Record<FeedStatus, { accent: string; badgeBg: string; badgeText: string }> = {
  good:    { accent: '#52b870', badgeBg: 'rgba(82,184,112,0.13)',  badgeText: '#52b870'  },
  soon:    { accent: '#d4a840', badgeBg: 'rgba(212,168,64,0.13)',  badgeText: '#d4a840'  },
  overdue: { accent: '#c05840', badgeBg: 'rgba(192,88,64,0.13)',   badgeText: '#c05840'  },
};

// ── Page ────────────────────────────────────────────────────────────────────

export default async function Home() {
  const geckos = await prisma.gecko.findMany({ orderBy: { id: 'asc' } });

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header
        className="anim-fade-in-up"
        style={{
          maxWidth: 600,
          margin: '0 auto',
          padding: '64px 32px 36px',
        }}
      >
        {/* Eye-catch label */}
        <p
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '0.7rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#c8a474',
            marginBottom: 14,
          }}
        >
          Care Journal · {new Date().getFullYear()}
        </p>

        {/* Title */}
        <h1
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.6rem, 8vw, 3.4rem)',
            fontWeight: 700,
            color: '#ddd0b4',
            lineHeight: 1.08,
            marginBottom: 10,
          }}
        >
          Gecko Care
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'var(--font-lora)',
            fontSize: '0.95rem',
            fontStyle: 'italic',
            color: '#728a78',
            marginBottom: 28,
          }}
        >
          ヤモリのお世話記録帳
        </p>

        {/* Divider */}
        <div className="divider-gold" />

        {/* Count + logout row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 16,
          }}
        >
          {geckos.length > 0 && (
            <p
              style={{
                fontFamily: 'var(--font-lora)',
                fontSize: '0.82rem',
                color: '#728a78',
              }}
            >
              {geckos.length}匹の記録
            </p>
          )}

          <div style={{ marginLeft: 'auto' }}>
            <LogoutBtn />
          </div>
        </div>
      </header>

      {/* ── Gecko list ─────────────────────────────────────────────────── */}
      <main
        style={{
          maxWidth: 600,
          margin: '0 auto',
          padding: '0 32px 80px',
        }}
      >
        {geckos.length === 0 ? (
          <p
            style={{
              fontFamily: 'var(--font-lora)',
              color: '#728a78',
              fontStyle: 'italic',
              textAlign: 'center',
              paddingTop: 64,
            }}
          >
            まだゲッコーが登録されていません
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {geckos.map((gecko, i) => {
              const info = getFeedingStatus(gecko.lastFedDate, gecko.feedingInterval);
              const st   = STATUS_STYLE[info.status];

              return (
                <Link
                  key={gecko.id}
                  href={`/geckos/${gecko.id}`}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <div
                    className="anim-fade-in-up gecko-card"
                    style={{
                      background: '#132215',
                      border: '1px solid rgba(200,164,116,0.09)',
                      borderLeft: `3px solid ${st.accent}`,
                      borderRadius: 10,
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      animationDelay: `${i * 0.07}s`,
                    }}
                  >
                    {/* Left — name + subtitle */}
                    <div>
                      <h2
                        style={{
                          fontFamily: 'var(--font-playfair)',
                          fontSize: '1.25rem',
                          fontWeight: 500,
                          color: '#ddd0b4',
                          marginBottom: 4,
                        }}
                      >
                        {gecko.name}
                      </h2>
                      <p
                        style={{
                          fontFamily: 'var(--font-lora)',
                          fontSize: '0.83rem',
                          color: '#728a78',
                        }}
                      >
                        {info.daysSince === 0
                          ? '今日給餌済み'
                          : `${info.daysSince}日前に給餌`}
                        {' '}·{' '}{gecko.feedingInterval}日間隔
                      </p>
                    </div>

                    {/* Right — badge + arrow */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        flexShrink: 0,
                        marginLeft: 16,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-lora)',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          padding: '4px 12px',
                          borderRadius: 99,
                          background: st.badgeBg,
                          color: st.badgeText,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {info.label}
                      </span>

                      {/* Chevron */}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        style={{ color: '#728a78', flexShrink: 0 }}
                      >
                        <path
                          d="M5 3l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
