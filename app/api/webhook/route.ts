import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  const body = await request.json();
  const event = body.events[0];

  // イベントがない、またはポストバック以外は無視
  if (!event || event.type !== 'postback') {
    return NextResponse.json({ ok: true });
  }

  // ボタンの data に仕込んだ文字列を解析 (action=fed&id=...)
  const params = new URLSearchParams(event.data);
  const action = params.get('action');
  const geckoId = params.get('id');

  if (action === 'fed' && geckoId) {
    try {
      // 1. DBの給餌日を「今日」に更新
      await prisma.gecko.update({
        where: { id: Number(geckoId) },
        data: { lastFedDate: new Date() },
      });

      // 2. LINEに応答を返す（replyTokenを使用）
      await fetch('https://api.line.me/v2/bot/message/reply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          replyToken: event.replyToken,
          messages: [{ type: 'text', text: 'あざす！' }],
        }),
      });

    } catch (error) {
      console.error('Database update error:', error);
    }
  }

  return NextResponse.json({ ok: true });
}
