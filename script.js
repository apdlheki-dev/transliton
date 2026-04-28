async function translateText() {
  let text = document.getElementById("inputText").value;
  let from = document.getElementById("fromLang").value;
  let to = document.getElementById("toLang").value;

  if (!text) return alert("اكتب أو استخرج ملف أولاً");

  // ✂️ تقسيم ذكي للنص الكبير
  let chunks = text.match(/.{1,900}/g);
  let result = "";

  for (let i = 0; i < chunks.length; i++) {

    document.getElementById("outputText").value =
      "🧠 جاري الترجمة الذكية... " +
      Math.floor((i / chunks.length) * 100) + "%";

    try {
      let res = await fetch(
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(chunks[i]) +
        "&langpair=" + from + "|" + to
      );

      let data = await res.json();

      let translated = data.responseData.translatedText;

      // 🧠 تحسين بسيط للجمل
      translated = translated
        .replace(/ ,/g, ",")
        .replace(/ \./g, ".")
        .replace(/  +/g, " ");

      result += translated + " ";

    } catch (e) {
      console.log("chunk error:", i);
    }
  }

  document.getElementById("outputText").value = result.trim();
}