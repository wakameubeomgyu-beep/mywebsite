const purposes = {
  reservation: {
    label: "予約確認",
    fields: [
      ["customerName", "お客様名", "例：田中様"],
      ["date", "予約日", "例：6月10日"],
      ["time", "予約時間", "例：10:00"],
      ["menu", "メニュー", "例：カット＋カラー"]
    ],
    create: ({ tone, values }) => {
      return [
        `${v(values.customerName)}様`,
        "",
        toneText(tone, {
          polite: "こんにちは。",
          soft: "こんにちは！",
          casual: "こんにちは！"
        }),
        "ご予約の確認でご連絡いたしました。",
        "",
        `${v(values.date)} ${v(values.time)}〜`,
        `メニュー：${v(values.menu)}`,
        "",
        "こちらでご予約をお取りしております。",
        toneText(tone, {
          polite: "当日はお気をつけてお越しください。",
          soft: "当日はどうぞお気をつけてお越しくださいね。",
          casual: "当日お会いできるのを楽しみにしています。"
        }),
        "よろしくお願いいたします。"
      ].join("\n");
    }
  },
  aftercare: {
    label: "アフターカウンセリング",
    fields: [
      ["customerName", "お客様名", "例：田中"],
      ["visitDate", "来店日", "例：5月30日"],
      ["treatment", "施術内容", "例：髪質改善トリートメント"],
      ["product", "購入商品", "例：ホームケアオイル"],
      ["timing", "使うタイミング", "例：お風呂上がりのドライヤー前"],
      ["nextReservation", "次回予約日時", "例：7月12日 11:00"],
      ["care", "伝えたいケア内容", "例：乾かす前に毛先中心につけてください"]
    ],
    create: ({ values }) => {
      const productLine = values.product.trim()
        ? [
          "",
          `ご購入いただいた${v(values.product)}は、${v(values.timing)}のタイミングでお使いください。`
        ]
        : [];

      const nextLine = values.nextReservation.trim()
        ? [`次回は${v(values.nextReservation)}〜でご予約をお取りしております。`]
        : [];

      return [
        `${v(values.customerName)}様`,
        "",
        "本日はご来店いただきありがとうございました！",
        "",
        `今回は${v(values.treatment)}の施術をさせていただきました。`,
        `仕上がりを長く綺麗に保つために、${v(values.care)}を意識してケアしていただくのがおすすめです。`,
        ...productLine,
        "",
        ...nextLine,
        "気になることがあればいつでもご相談ください☺️"
      ].join("\n");
    }
  },
  price: {
    label: "料金案内",
    fields: [
      ["menu", "メニュー", "例：髪質改善カラー"],
      ["price", "金額", "例：16,500円"],
      ["counselingFee", "初回カウンセリング料", "例：無料 / 1,100円"],
      ["longFee", "ロング料金の有無", "例：鎖骨下＋1,100円"]
    ],
    create: ({ tone, values }) => [
      "お問い合わせありがとうございます。",
      "",
      `${v(values.menu)}の料金は${v(values.price)}です。`,
      `初回カウンセリング料：${v(values.counselingFee)}`,
      `ロング料金：${v(values.longFee)}`,
      "",
      toneText(tone, {
        polite: "髪の状態によって最適な内容が変わる場合がございますので、当日カウンセリングで詳しくご提案いたします。",
        soft: "髪の状態を見ながら、無理のない内容でご提案させていただきますね。",
        casual: "髪の状態を見て、当日いちばん合う内容をご提案しますね。"
      })
    ].join("\n")
  },
  time: {
    label: "施術時間案内",
    fields: [
      ["menu", "メニュー", "例：縮毛矯正＋カット"],
      ["duration", "目安時間", "例：3時間半〜4時間"],
      ["firstCounseling", "初回カウンセリングの有無", "例：あり / なし"]
    ],
    create: ({ tone, values }) => [
      "お問い合わせありがとうございます。",
      "",
      `${v(values.menu)}の施術時間は、目安として${v(values.duration)}ほど見ていただいております。`,
      `初回カウンセリング：${v(values.firstCounseling)}`,
      "",
      toneText(tone, {
        polite: "髪の状態や履歴によって前後する場合がございますので、お時間には少し余裕を持ってお越しください。",
        soft: "髪の状態を丁寧に確認しながら進めますので、少し余裕を持ってお越しいただけると安心です。",
        casual: "髪の状態によって少し前後することがあるので、余裕を持って来ていただけると安心です。"
      })
    ].join("\n")
  },
  cancel: {
    label: "キャンセル対応",
    fields: [
      ["customerName", "お客様名", "例：田中"],
      ["reason", "理由", "例：体調不良のため"],
      ["nextProposal", "次回提案の有無", "例：あり / なし"]
    ],
    create: ({ values }) => [
      `${v(values.customerName)}様`,
      "",
      "ご連絡ありがとうございます。",
      "キャンセルの件、承知いたしました。",
      "",
      "またご都合の良いお日にちがございましたら、改めてご相談ください。",
      "ご連絡いただきありがとうございました。"
    ].join("\n")
  },
  late: {
    label: "遅刻対応",
    fields: [
      ["lateTime", "遅れる時間", "例：15分ほど"],
      ["available", "施術可能か", "例：可能 / 内容により相談"],
      ["menuChange", "メニュー変更の可能性", "例：あり / なし"]
    ],
    create: ({ tone, values }) => [
      "ご連絡ありがとうございます。",
      "",
      `${v(values.lateTime)}ほど遅れるとのこと、承知いたしました。`,
      `本日の施術：${v(values.available)}`,
      `メニュー変更の可能性：${v(values.menuChange)}`,
      "",
      toneText(tone, {
        polite: "到着されましたら、残りのお時間でできる内容を改めてご相談させていただきます。",
        soft: "到着後にお時間を見ながら、できる範囲で一番よい内容をご相談しましょう。",
        casual: "着いたら時間を見て、できる内容を一緒に決めましょう。"
      })
    ].join("\n")
  },
  product: {
    label: "商品購入後フォロー",
    fields: [
      ["product", "購入商品", "例：洗い流さないトリートメント"],
      ["timing", "使うタイミング", "例：お風呂上がりのドライヤー前"],
      ["amount", "使用量", "例：1〜2プッシュ"],
      ["note", "注意点", "例：根元につけすぎないようにしてください"]
    ],
    create: ({ tone, values }) => [
      `先日は${v(values.product)}をご購入いただきありがとうございました。`,
      "",
      `使うタイミング：${v(values.timing)}`,
      `使用量：${v(values.amount)}`,
      `注意点：${v(values.note)}`,
      "",
      toneText(tone, {
        polite: "使い方で分からないことがございましたら、いつでもご相談ください。",
        soft: "使いながら気になることがあれば、いつでもLINEしてくださいね。",
        casual: "使ってみて分からないことがあれば、気軽に聞いてくださいね。"
      })
    ].join("\n")
  }
};

const purposeSelect = document.querySelector("#purpose");
const dynamicFields = document.querySelector("#dynamicFields");
const generateButton = document.querySelector("#generateButton");
const copyButton = document.querySelector("#copyButton");
const output = document.querySelector("#output");
const copyStatus = document.querySelector("#copyStatus");

function toneText(tone, options) {
  return options[tone] || options.polite;
}

function v(value) {
  return value?.trim() || "未入力";
}

function currentTone() {
  return document.querySelector('input[name="tone"]:checked').value;
}

function renderPurposeOptions() {
  purposeSelect.innerHTML = Object.entries(purposes)
    .map(([key, purpose]) => `<option value="${key}">${purpose.label}</option>`)
    .join("");
}

function renderFields() {
  const purpose = purposes[purposeSelect.value];

  dynamicFields.innerHTML = purpose.fields.map(([key, label, placeholder]) => `
    <div class="field">
      <label for="${key}">${label}</label>
      <input id="${key}" name="${key}" type="text" placeholder="${placeholder}">
    </div>
  `).join("");

  output.value = "";
  copyStatus.textContent = "";
}

function collectValues() {
  return Object.fromEntries(
    Array.from(dynamicFields.querySelectorAll("input")).map((input) => [input.name, input.value])
  );
}

function generateMessage() {
  const purpose = purposes[purposeSelect.value];
  output.value = purpose.create({
    tone: currentTone(),
    values: collectValues()
  });
  copyStatus.textContent = "";
}

async function copyMessage() {
  if (!output.value.trim()) {
    generateMessage();
  }

  try {
    await navigator.clipboard.writeText(output.value);
    copyStatus.textContent = "コピーしました。LINEに貼り付けて使えます。";
  } catch {
    output.select();
    document.execCommand("copy");
    copyStatus.textContent = "コピーしました。LINEに貼り付けて使えます。";
  }
}

purposeSelect.addEventListener("change", renderFields);
generateButton.addEventListener("click", generateMessage);
copyButton.addEventListener("click", copyMessage);

renderPurposeOptions();
renderFields();
