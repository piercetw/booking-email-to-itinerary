"use strict";

/**
 * Placeholder AI module for booking email → trip itinerary.
 *
 * Default path: deterministic mock of a Taipei → Kyoto sample trip.
 * No network calls.
 *
 * To swap in a real model (email parse + itinerary + weather):
 *   1. Set AI_API_KEY in the environment (see .env.example).
 *   2. Implement the marked section in callRealModel() below.
 */

const MOCK = {
  summary: {
    trip: "臺北 → 京都，4 晚",
    dates: "2026-12-02 至 2026-12-06（台北時間）",
    outbound: "NU 168，TPE 08:40 → KIX 12:10（範例航空）",
    inbound: "NU 169，KIX 13:30 → TPE 15:55（範例航空）",
    stay: "櫻川旅舍（範例旅館），京都市東山區",
  },
  days: [
    {
      date: "2026-12-02",
      weekday: "週三",
      title: "出發日",
      weather: "京都晴，7–14°C（示意）",
      events: [
        { time: "05:50", title: "出發前往臺北桃園機場", detail: "預留安檢時間。備案：改搭機場捷運，約 40 分鐘。" },
        { time: "08:40", title: "NU 168 起飛，12:10 抵達關西空港", detail: "範例航空，確認碼 SAMPLE-NU168。" },
        { time: "13:30", title: "關空特急到京都車站", detail: "約 75 分鐘。備案：改搭利木津巴士直達京都車站。" },
        { time: "16:00", title: "入住櫻川旅舍", detail: "東山區，範例旅館。晚上就近在祇園或先斗町用餐。" },
      ],
    },
    {
      date: "2026-12-03",
      weekday: "週四",
      title: "東山散步",
      weather: "多雲，8–15°C（示意）",
      events: [
        { time: "09:00", title: "清水寺、二年坂", detail: "從旅舍步行可到。備案：下雨改看京都國立博物館。" },
        { time: "12:30", title: "東山區用午餐", detail: "就近找一家小館。備案：人多就改到寺町通。" },
        { time: "15:00", title: "高台寺、祇園", detail: "天黑得早，建議 17:00 前返回旅舍。" },
      ],
    },
    {
      date: "2026-12-04",
      weekday: "週五",
      title: "嵐山與鴨川",
      weather: "晴，6–13°C（示意）",
      events: [
        { time: "08:30", title: "前往嵐山", detail: "乘京都市巴士或嵐電，約 1 小時。備案：路線擁擠時改搭計程車。" },
        { time: "10:00", title: "嵐山竹林、野宮神社", detail: "山路可能濕滑，穿止滑鞋。" },
        { time: "14:30", title: "渡月橋，沿鴨川散步", detail: "可一路往東山方向返。備案：累了就在嵐山搭巴士直接回旅舍。" },
      ],
    },
    {
      date: "2026-12-05",
      weekday: "週六",
      title: "市中心留白",
      weather: "陰，9–16°C（示意）",
      events: [
        { time: "09:30", title: "錦市場、河原町", detail: "留給自由行走和買手信。備案：下雨改進京都文化博物館。" },
        { time: "15:00", title: "祇園、南禪寺", detail: "人多時可以改去南禪寺疏水。晚餐建議早一點訂位。" },
      ],
    },
    {
      date: "2026-12-06",
      weekday: "週日",
      title: "返程日",
      weather: "京都晴，7–14°C；臺北夜間涼（示意）",
      events: [
        { time: "09:00", title: "退房，前往京都車站", detail: "行李可先寄放。" },
        { time: "10:30", title: "關空特急到關西空港", detail: "約 75 分鐘。備案：改搭利木津巴士。" },
        { time: "13:30", title: "NU 169 起飛，15:55 抵達桃園", detail: "範例航空，確認碼 SAMPLE-NU169。" },
      ],
    },
  ],
  provider: "mock",
};

function mockTransform(_input) {
  return JSON.parse(JSON.stringify(MOCK));
}

async function callRealModel(input) {
  // === SWAP IN A REAL MODEL HERE ===
  // Use process.env.AI_API_KEY to call your provider with input.subject / input.body.
  console.warn(
    "AI_API_KEY is set, but callRealModel() is still a stub. Returning mock output.",
  );
  const result = mockTransform(input);
  result.provider = "mock-stub-with-key";
  return result;
}

async function transform(input) {
  if (process.env.AI_API_KEY) {
    return callRealModel(input);
  }
  return mockTransform(input);
}

module.exports = { transform };
