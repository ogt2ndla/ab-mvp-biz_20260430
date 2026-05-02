import { NextRequest, NextResponse } from "next/server";

const KEYWORDS = ["安全帯", "声かけ", "確認", "指導", "装着", "停止", "注意", "報告", "点検", "許可"];

function scoreResponse(text: string): number {
  let count = 0;
  for (const kw of KEYWORDS) {
    if (text.includes(kw)) count++;
  }
  return count;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const input: string = body.input ?? "";

    if (!input || typeof input !== "string") {
      return NextResponse.json({ error: "input field is required" }, { status: 400 });
    }

    const score = scoreResponse(input);
    const pass = score >= 2;
    const evaluation = score >= 3 ? "適切" : score >= 2 ? "要改善" : "不適切";
    const feedback = pass
      ? "安全管理の観点から適切な対応が含まれています。法定要件を満たした指導内容です。"
      : "安全帯装着確認や作業停止指示など法定要件に基づく具体的な指導が不足しています。";
    const advice = pass
      ? "引き続き法令遵守の指導を継続してください。"
      : "安全帯・作業停止・報告の3点を必ず含めてください。";

    return NextResponse.json({
      evaluation,
      feedback,
      advice,
      result: pass ? "pass" : "fail",
      score,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
