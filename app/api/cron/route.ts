import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { addDays, isAfter } from 'date-fns';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    // null の可能性を考慮してチェック
    if (!authHeader || authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return new Response('Unauthorized', { status: 401 });
    }
    // 1. すべてのヤモリのデータを取得
    const geckos = await prisma.gecko.findMany();
    // Webhook用のエンドポイントなどで、送られてくる event.source.userId を取得する
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const targets = geckos.filter((gecko) => {
      const nextFeedingDate = new Date(addDays(gecko.lastFedDate, gecko.feedingInterval));
      return isAfter(today, nextFeedingDate);
    });

    // 送信結果をカウントするための変数
    let sentCount = 0;

    // 2. 対象のヤモリがいればLINEを送る
    for (const gecko of targets) {
      await fetch('https://api.line.me/v2/bot/message/push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          to: process.env.LINE_USER_ID!,
          messages: [
            {
              type: "template",
              altText: "ごはんくれ！",
              template: {
                type: "buttons",
                text: "ごはんくれ！",
                actions: [
                  {
                    type: "postback",
                    label: "あげた！",
                    data: `action=fed&id=${gecko.id}`,
                    displayText: "ごはんあげたよ！"
                  }
                ]
              }
            }
          ]
        }),
      });

      sentCount++;
      // ここで return してしまうと、1匹目で処理が終わるので消します
    }

    // 3. 【重要】すべての処理が終わった後にレスポンスを返す
    return NextResponse.json({
      message: `通知処理完了`,
      targetsCount: targets.length,
      sentCount: sentCount
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: '通知処理に失敗しました' }, { status: 500 });
  }
}
