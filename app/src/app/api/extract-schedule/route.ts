import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const responseSchema: Schema = {
  type: SchemaType.ARRAY,
  items: {
    type: SchemaType.OBJECT,
    properties: {
      date: { type: SchemaType.STRING, description: "yyyy-mm-dd" },
      time: { type: SchemaType.STRING, description: "hh:mm" },
      cast: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
    },
    required: ["date", "time", "cast"],
  },
};

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const files = formData.getAll("images") as File[];
  const performanceStartDate = formData.get("startDate") as string | null;

  if (!files.length) {
    return NextResponse.json({ error: "이미지가 없습니다." }, { status: 400 });
  }

  const inlineImages = await Promise.all(
    files.map(async (file) => ({
      inlineData: {
        mimeType: file.type,
        data: Buffer.from(await file.arrayBuffer()).toString("base64"),
      },
    }))
  );

  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema,
    },
  });

  // 공연의 실제 등록 시작일을 기준 연도로 사용. 없으면 현재 연도로 폴백.
  const [baseYear, baseMonth] = performanceStartDate
    ? performanceStartDate.split("-").map(Number)
    : [new Date().getFullYear(), new Date().getMonth() + 1];

  const result = await model.generateContent([
    ...inlineImages,
    {
      text: `첨부한 이미지들은 공연 캐스팅 스케줄이야. '김준수'의 스케줄만 뽑아서 반환해.
이 공연은 ${baseYear}년 ${baseMonth}월에 시작해. 이미지에 연도가 별도로 적혀 있지 않다면,
월이 ${baseMonth}월 이상이면 ${baseYear}년으로, 월이 ${baseMonth}월보다 작으면(해를 넘겨 이어지는 공연이면) ${baseYear + 1}년으로 간주해.`,
    },
  ]);

  const schedules = JSON.parse(result.response.text()) as { date: string; time: string; cast: string[] }[];

  // 안전장치: LLM이 연도 규칙을 놓쳤을 경우를 대비해 월 기준으로 재보정.
  const correctedSchedules = schedules.map((s) => {
    const [, month, day] = s.date.split("-");
    if (!month || !day) return s;
    const year = Number(month) >= baseMonth ? baseYear : baseYear + 1;
    return { ...s, date: `${year}-${month}-${day}` };
  });

  return NextResponse.json({ schedules: correctedSchedules });
}
