// 学習スケジュールデータ（日々の更新はこのファイルだけ差し替える）
// 形式: 日付(YYYY-MM-DD) -> セッション名 -> [{label, minutes}]
window.SCHEDULE = {
  "2026-12-09": {
    "夜": [
      { label: "管理 計算 Q-27 設備投資の経済性計算（1）", minutes: 70 },
      { label: "経営学 講義 第2回", minutes: 40 },
      { label: "財務理論 テキスト 論上1範囲の確認", minutes: 40 }
    ]
  },
  "2026-12-10": {
    "通勤行き": [
      { label: "財務理論 論証（CPA Web問題集）", minutes: 40 }
    ],
    "通勤帰り": [
      { label: "企業法 論点まとめ", minutes: 40 }
    ],
    "昼": [
      { label: "財務理論 理論確認", minutes: 40 }
    ],
    "夜": [
      { label: "租税 法人税 問題1-1 解き直し＋問題2-4〜", minutes: 70 },
      { label: "財務理論 講義＋集約", minutes: 40 },
      { label: "財務理論 テキスト 論上1範囲の確認", minutes: 40 }
    ]
  },
  "2026-12-11": {
    "通勤行き": [
      { label: "管理 カード", minutes: 40 }
    ],
    "通勤帰り": [
      { label: "財務理論 過去問", minutes: 40 }
    ],
    "昼": [
      { label: "租税Input テキスト加工", minutes: 40 }
    ],
    "夜": [
      { label: "財務 計算 第2編 問題1-1 連結財務諸表作成の基本問題", minutes: 70 },
      { label: "企業法 論点まとめの加工", minutes: 40 },
      { label: "財務理論 テキスト 論上1範囲（棚卸）", minutes: 40 }
    ]
  }
};
