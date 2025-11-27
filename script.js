const defaultConfig = {
  canvas_title: "Japanese Learning Canvas",
  background_color: "#667eea",
  surface_color: "#ffffff",
  text_color: "#333333",
  primary_action_color: "#667eea",
  secondary_action_color: "#27ae60",
  font_family: "Noto Sans JP",
  font_size: 16,
};

let vocabularyList = [];
let backgroundImageData = null;

const element = {
  defaultConfig,
  onConfigChange: async (config) => {
    const customFont = config.font_family || defaultConfig.font_family;
    const baseSize = config.font_size || defaultConfig.font_size;
    const backgroundColor =
      config.background_color || defaultConfig.background_color;
    const surfaceColor = config.surface_color || defaultConfig.surface_color;
    const textColor = config.text_color || defaultConfig.text_color;
    const primaryColor =
      config.primary_action_color || defaultConfig.primary_action_color;
    const secondaryColor =
      config.secondary_action_color || defaultConfig.secondary_action_color;

    document.body.style.fontFamily = `${customFont}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
    document.body.style.background = `linear-gradient(135deg, ${backgroundColor} 0%, ${backgroundColor}dd 100%)`;

    document.getElementById("appTitle").textContent =
      config.canvas_title || defaultConfig.canvas_title;
    document.getElementById("appTitle").style.fontSize = `${baseSize * 2}px`;

    const inputSection = document.querySelector(".input-section");
    const canvasContainer = document.querySelector(".canvas-container");
    inputSection.style.background = surfaceColor;
    canvasContainer.style.background = `linear-gradient(135deg, ${backgroundColor} 0%, ${backgroundColor}dd 100%)`;

    const labels = document.querySelectorAll("label");
    labels.forEach((label) => {
      label.style.color = textColor;
      label.style.fontSize = `${baseSize * 0.875}px`;
    });

    const japaneseSentence = document.querySelector(".japanese-sentence");
    const romaji = document.querySelector(".romaji");
    const meaning = document.querySelector(".meaning");
    const vocabTitle = document.querySelector(".vocabulary-title");

    japaneseSentence.style.color = "#fff5e1";
    japaneseSentence.style.fontSize = `${baseSize * 2.25}px`;
    japaneseSentence.style.textShadow =
      "0 3px 12px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(255, 200, 100, 0.3)";

    romaji.style.color = "#ffd1dc";
    romaji.style.fontSize = `${baseSize * 1.125}px`;
    romaji.style.textShadow =
      "0 2px 10px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(255, 150, 200, 0.4)";

    meaning.style.color = "#fffbf0";
    meaning.style.fontSize = `${baseSize * 1.25}px`;
    meaning.style.textShadow =
      "0 2px 10px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(255, 200, 150, 0.3)";

    vocabTitle.style.color = textColor;
    vocabTitle.style.fontSize = `${baseSize * 1.5}px`;

    const vocabWords = document.querySelectorAll(".vocab-word");
    const vocabMeanings = document.querySelectorAll(".vocab-meaning");

    vocabWords.forEach((word) => {
      word.style.color = "#fff9e6";
      word.style.fontSize = `${baseSize * 1.25}px`;
      word.style.textShadow =
        "0 2px 10px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(255, 220, 120, 0.4)";
    });

    vocabMeanings.forEach((meaning) => {
      meaning.style.color = "#ffe0f0";
      meaning.style.fontSize = `${baseSize}px`;
      meaning.style.textShadow =
        "0 2px 10px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(255, 180, 220, 0.3)";
    });

    const addVocabBtn = document.querySelector(".add-vocab-btn");
    const generateBtn = document.querySelector(".generate-btn");
    const downloadBtn = document.querySelector(".download-btn");

    addVocabBtn.style.background = primaryColor;
    addVocabBtn.style.fontSize = `${baseSize}px`;

    generateBtn.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}dd 100%)`;
    generateBtn.style.fontSize = `${baseSize * 1.125}px`;

    downloadBtn.style.background = secondaryColor;
    downloadBtn.style.fontSize = `${baseSize}px`;
  },
  mapToCapabilities: (config) => ({
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) => {
          config.background_color = value;
          window.elementSdk.setConfig({ background_color: value });
        },
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (value) => {
          config.surface_color = value;
          window.elementSdk.setConfig({ surface_color: value });
        },
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          config.text_color = value;
          window.elementSdk.setConfig({ text_color: value });
        },
      },
      {
        get: () =>
          config.primary_action_color || defaultConfig.primary_action_color,
        set: (value) => {
          config.primary_action_color = value;
          window.elementSdk.setConfig({ primary_action_color: value });
        },
      },
      {
        get: () =>
          config.secondary_action_color || defaultConfig.secondary_action_color,
        set: (value) => {
          config.secondary_action_color = value;
          window.elementSdk.setConfig({ secondary_action_color: value });
        },
      },
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || defaultConfig.font_family,
      set: (value) => {
        config.font_family = value;
        window.elementSdk.setConfig({ font_family: value });
      },
    },
    fontSizeable: {
      get: () => config.font_size || defaultConfig.font_size,
      set: (value) => {
        config.font_size = value;
        window.elementSdk.setConfig({ font_size: value });
      },
    },
  }),
  mapToEditPanelValues: (config) =>
    new Map([
      ["canvas_title", config.canvas_title || defaultConfig.canvas_title],
    ]),
};

if (window.elementSdk) {
  window.elementSdk.init(element);
}

// Hàm chuyển đổi furigana thành HTML với thẻ ruby
function convertFuriganaToHTML(text) {
  // Pattern: Chữ_Hán(hiragana) -> <ruby>Chữ_Hán<rt>hiragana</rt></ruby>
  return text.replace(
    /([一-龯々]+)\(([ぁ-ん]+)\)/g,
    "<ruby>$1<rt>$2</rt></ruby>"
  );
}

// Xử lý upload ảnh nền
document
  .getElementById("backgroundImage")
  .addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = function (event) {
        backgroundImageData = event.target.result;
        document.getElementById("previewImg").src = backgroundImageData;
        document.getElementById("imagePreview").style.display = "block";
      };
      reader.readAsDataURL(file);
    }
  });

// Xóa ảnh nền
document
  .getElementById("removeImageBtn")
  .addEventListener("click", function () {
    backgroundImageData = null;
    document.getElementById("backgroundImage").value = "";
    document.getElementById("imagePreview").style.display = "none";
  });

function addVocabulary() {
  const word = document.getElementById("vocabWord").value.trim();
  const meaning = document.getElementById("vocabMeaning").value.trim();

  if (word && meaning) {
    vocabularyList.push({ word, meaning });
    updateVocabList();
    document.getElementById("vocabWord").value = "";
    document.getElementById("vocabMeaning").value = "";
  }
}

function removeVocabulary(index) {
  vocabularyList.splice(index, 1);
  updateVocabList();
}

function updateVocabList() {
  const vocabListEl = document.getElementById("vocabList");
  vocabListEl.innerHTML = vocabularyList
    .map(
      (vocab, index) => `
    <div class="vocab-item">
      <span>${vocab.word} - ${vocab.meaning}</span>
      <button class="remove-btn" onclick="removeVocabulary(${index})">×</button>
    </div>
  `
    )
    .join("");
}

function generateCanvas() {
  const furigana = document.getElementById("furiganaInput").value.trim();
  const romaji = document.getElementById("romajiInput").value.trim();
  const meaning = document.getElementById("meaning").value.trim();

  if (!furigana || !romaji || !meaning || vocabularyList.length === 0) {
    return;
  }

  // Chuyển đổi furigana sang HTML với ruby tags
  const japaneseHTML = convertFuriganaToHTML(furigana);
  document.getElementById("displaySentence").innerHTML = japaneseHTML;
  document.getElementById("displayRomaji").textContent = romaji;
  document.getElementById("displayMeaning").textContent = meaning;

  const config = window.elementSdk ? window.elementSdk.config : defaultConfig;
  const baseSize = config.font_size || defaultConfig.font_size;
  const primaryColor =
    config.primary_action_color || defaultConfig.primary_action_color;
  const textColor = config.text_color || defaultConfig.text_color;
  const backgroundColor =
    config.background_color || defaultConfig.background_color;

  // Áp dụng ảnh nền nếu có
  const canvasContainer = document.getElementById("canvasContainer");
  if (backgroundImageData) {
    canvasContainer.style.background = `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('${backgroundImageData}')`;
    canvasContainer.style.backgroundSize = "cover";
    canvasContainer.style.backgroundPosition = "center";
  } else {
    canvasContainer.style.background = `linear-gradient(135deg, ${backgroundColor} 0%, ${backgroundColor}dd 100%)`;
    canvasContainer.style.backgroundSize = "";
    canvasContainer.style.backgroundPosition = "";
  }

  // Tính toán kích thước font động dựa trên số lượng từ vựng
  const vocabCount = vocabularyList.length;
  let sentenceFontSize = baseSize * 2.0;
  let romajiFontSize = baseSize * 1.125;
  let meaningFontSize = baseSize * 1.125;
  let vocabTitleSize = baseSize * 1.25;
  let vocabWordSize = baseSize * 1.125;
  let vocabMeaningSize = baseSize * 1.0;
  let vocabGap = 10;
  let vocabPadding = 12;

  // Điều chỉnh kích thước dựa trên số lượng từ
  if (vocabCount > 15) {
    sentenceFontSize = baseSize * 1.4;
    romajiFontSize = baseSize * 0.9;
    meaningFontSize = baseSize * 0.9;
    vocabTitleSize = baseSize * 1.0;
    vocabWordSize = baseSize * 0.875;
    vocabMeaningSize = baseSize * 0.8;
    vocabGap = 5;
    vocabPadding = 8;
  } else if (vocabCount > 10) {
    sentenceFontSize = baseSize * 1.6;
    romajiFontSize = baseSize * 0.95;
    meaningFontSize = baseSize * 0.95;
    vocabTitleSize = baseSize * 1.125;
    vocabWordSize = baseSize * 0.95;
    vocabMeaningSize = baseSize * 0.875;
    vocabGap = 7;
    vocabPadding = 10;
  } else if (vocabCount > 7) {
    sentenceFontSize = baseSize * 1.75;
    romajiFontSize = baseSize * 1.0;
    meaningFontSize = baseSize * 1.0;
    vocabTitleSize = baseSize * 1.1875;
    vocabWordSize = baseSize * 1.0;
    vocabMeaningSize = baseSize * 0.9375;
    vocabGap = 8;
    vocabPadding = 11;
  }

  document.getElementById(
    "displaySentence"
  ).style.fontSize = `${sentenceFontSize}px`;
  document.getElementById(
    "displayRomaji"
  ).style.fontSize = `${romajiFontSize}px`;
  document.getElementById(
    "displayMeaning"
  ).style.fontSize = `${meaningFontSize}px`;
  document.getElementById(
    "vocabSectionTitle"
  ).style.fontSize = `${vocabTitleSize}px`;

  const vocabularyGrid = document.getElementById("vocabularyGrid");
  vocabularyGrid.style.gap = `${vocabGap}px`;

  // Thêm class grid-mode nếu có nhiều hơn 2 từ vựng
  if (vocabCount > 2) {
    vocabularyGrid.classList.add("grid-mode");
  } else {
    vocabularyGrid.classList.remove("grid-mode");
  }

  vocabularyGrid.innerHTML = vocabularyList
    .map((vocab) => {
      const vocabHTML = convertFuriganaToHTML(vocab.word);
      return `
      <div class="vocab-card" style="padding: ${vocabPadding}px 16px;">
        <div class="vocab-word" style="color: #fff9e6; font-size: ${vocabWordSize}px; text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(255, 220, 120, 0.4);">${vocabHTML}</div>
        <div class="vocab-meaning" style="color: #ffe0f0; font-size: ${vocabMeaningSize}px; text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(255, 180, 220, 0.3);">${vocab.meaning}</div>
      </div>
    `;
    })
    .join("");

  document.getElementById("canvasContainer").classList.add("visible");
  document.getElementById("downloadBtn").style.display = "block";
  document
    .getElementById("canvasContainer")
    .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("addVocabBtn").addEventListener("click", addVocabulary);

document.getElementById("vocabWord").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    document.getElementById("vocabMeaning").focus();
  }
});

document.getElementById("vocabMeaning").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addVocabulary();
  }
});

document
  .getElementById("generateBtn")
  .addEventListener("click", generateCanvas);

document.getElementById("downloadBtn").addEventListener("click", async () => {
  const downloadBtn = document.getElementById("downloadBtn");
  const canvas = document.getElementById("canvasContainer");

  downloadBtn.disabled = true;
  downloadBtn.textContent = "⏳ Đang tạo hình ảnh...";

  try {
    const canvasElement = await html2canvas(canvas, {
      backgroundColor: "#ffffff",
      scale: 2,
      logging: false,
      useCORS: true,
    });

    canvasElement.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `japanese-canvas-${Date.now()}.png`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      downloadBtn.disabled = false;
      downloadBtn.textContent = "💾 Tải xuống dưới dạng hình ảnh";

      showMessage("✅ Đã tải xuống hình ảnh thành công!");
    }, "image/png");
  } catch (error) {
    downloadBtn.disabled = false;
    downloadBtn.textContent = "💾 Tải xuống dưới dạng hình ảnh";
    showMessage("❌ Có lỗi xảy ra. Vui lòng thử lại!");
  }
});

function showMessage(text) {
  const message = document.createElement("div");
  message.textContent = text;
  message.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 24px 32px;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    z-index: 1000;
    max-width: 400px;
    text-align: center;
    font-size: 16px;
  `;

  const backdrop = document.createElement("div");
  backdrop.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 999;
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(message);

  backdrop.addEventListener("click", () => {
    document.body.removeChild(backdrop);
    document.body.removeChild(message);
  });

  setTimeout(() => {
    if (document.body.contains(backdrop) && document.body.contains(message)) {
      document.body.removeChild(backdrop);
      document.body.removeChild(message);
    }
  }, 2000);
}
