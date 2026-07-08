/* ==========================================================================
   JavaScript for Senior-Friendly Philips 7.2L Airfryer Interactive Guide
   ========================================================================== */

// High-fidelity SVG Panel Icons matching the physical Philips airfryer interface
const KEY_MENU = `<span class="panel-key"><svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>選單</span>`;
const KEY_TEMP = `<span class="panel-key"><svg viewBox="0 0 24 24"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>溫度</span>`;
const KEY_TIME = `<span class="panel-key"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>時間</span>`;
const KEY_PLAY = `<span class="panel-key"><svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>啟動</span>`;
const KEY_LIGHT = `<span class="panel-key"><svg viewBox="0 0 24 24"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .4 2.5 1.5 3.5.7.8 1.3 1.5 1.5 2.5"></path><line x1="9" y1="18" x2="15" y2="18"></line><line x1="10" y1="22" x2="14" y2="22"></line></svg>照明燈</span>`;

// Recipe database tailored to Philips 7.2L Starry Plus
const recipes = {
  sweetPotato: {
    name: "黃金地瓜 (蕃薯)",
    icon: "🍠",
    desc: "營養好消化，甜軟糯口",
    modes: {
      steam: {
        temp: "100°C",
        time: "25-30 分鐘",
        prep: "地瓜清洗乾淨，不用去皮，整顆放入炸籃即可（若特別大顆可切對半以加快熟化）。",
        steps: [
          "在氣炸鍋的水箱中加入乾淨的過濾水。",
          `將地瓜放入炸籃，按面板上的 ${KEY_MENU} 切換至【蒸】模式，按 ${KEY_TEMP} 設定 100°C，按 ${KEY_TIME} 設定 25 分鐘，最後按下 ${KEY_PLAY}。`,
          `利用「蒸氣透視窗」觀察。可按面板上的 ${KEY_LIGHT} 鍵開啟內部燈光，水氣會充滿視窗。可用筷子戳戳看，能輕易穿透即代表熟透。`,
          "蒸熟後取出，口感濕潤香甜，非常適合牙口不好的長輩直接食用！"
        ],
        feature: "使用純蒸氣模式，鎖住地瓜本身的天然甘甜與水分，軟糯無負擔。"
      },
      steamFry: {
        temp: "160°C",
        time: "35 分鐘",
        prep: "地瓜洗淨擦乾，整顆放入炸籃（建議選中小顆，受熱更快）。",
        steps: [
          `水箱加滿水。將地瓜放入炸籃，按面板上的 ${KEY_MENU} 切換至【蒸炸】模式，按 ${KEY_TEMP} 設定 160°C，按 ${KEY_TIME} 設定 35 分鐘，最後按下 ${KEY_PLAY}。`,
          `前半段利用蒸氣鎖住甜味，後半段氣炸烘烤收乾。可隨時按 ${KEY_LIGHT} 鍵開燈觀察，透過「透視窗」可以看到地瓜表面微微冒出糖蜜。`,
          "海星底盤受熱極度均勻，烹調過程中「完全不需要」拉開炸籃手動翻面。",
          "烤好後外皮微焦香、內裡像地瓜泥一樣綿密，外酥內軟超美味！"
        ],
        feature: "蒸炸模式能同時保留蒸煮的綿密與烤地瓜的焦糖蜜香！"
      },
      airFry: {
        temp: "190°C",
        time: "40 分鐘",
        prep: "地瓜洗淨擦乾，表面用叉子戳幾個小洞，能釋放熱壓力並流出焦糖蜜。",
        steps: [
          `直接將地瓜放入炸籃，按面板上的 ${KEY_MENU} 切換至【氣炸】模式，按 ${KEY_TEMP} 設定 190°C，按 ${KEY_TIME} 設定 40 分鐘，最後按下 ${KEY_PLAY}。`,
          "經典「海星底盤」反射高速熱風能將熱量均勻送達地瓜核心，表皮烤得金黃焦香。",
          `隨時點亮 ${KEY_LIGHT} 透過「透視窗」觀察，當地瓜表皮微微收縮、香氣飄出時代表大功告成！`,
          "出爐後是傳統的烤地瓜，果肉香Q，焦香濃郁。"
        ],
        feature: "純氣炸能烤出類似炭烤地瓜的傳統焦香風味，香Q有嚼勁。"
      }
    }
  },
  chicken: {
    name: "美味烤全雞 (整隻雞)",
    icon: "🍗",
    desc: "7.2L 超大容量，整隻烤雞不擁擠",
    modes: {
      steam: {
        temp: "100°C",
        time: "35-40 分鐘",
        prep: "全雞（約1.2公斤）洗淨，內外抹上少許鹽、米酒與蒜頭醃製 20 分鐘。",
        steps: [
          "水箱加滿水。將醃製好的全雞胸朝上平放入 7.2L 寬敞的炸籃中。",
          `按面板上的 ${KEY_MENU} 選擇【蒸】模式，按 ${KEY_TEMP} 設定 100°C，按 ${KEY_TIME} 設定 35 分鐘，最後按下 ${KEY_PLAY}。`,
          `可隨時點按面板上的 ${KEY_LIGHT} 鍵，透過「蒸氣透視窗」觀察雞皮熟化狀態，蒸氣飽滿，雞肉不會乾柴。`,
          "完成後即是原汁原味的白斬蒸雞，撕開時雞汁流溢，肉質極度鮮嫩滑口！"
        ],
        feature: "7.2L 超大炸籃平放整隻雞非常輕鬆，純蒸模式做出最健康的無油嫩雞肉。"
      },
      steamFry: {
        temp: "170°C",
        time: "45 分鐘",
        prep: "全雞醃製後，表皮刷上一層薄薄的蜂蜜水或醬油以利上色。",
        steps: [
          `水箱加滿水。全雞放入炸籃，按面板上的 ${KEY_MENU} 選擇【蒸炸】模式，按 ${KEY_TEMP} 設定 170°C，按 ${KEY_TIME} 設定 45 分鐘，最後按下 ${KEY_PLAY}。`,
          `前 20 分鐘蒸煮鎖水，後 25 分鐘自動氣炸。可透過「蒸氣透視窗」並按下 ${KEY_LIGHT} 鍵，親眼看見雞皮漸漸轉為金黃酥脆、油脂滋滋作響的過程，非常療癒！`,
          "海星底盤的熱對流讓雞底部也一樣受熱，全過程完全免翻面！",
          "出爐後斬件，外皮薄脆如紙，裡面的雞胸肉卻依然多汁不柴，極力推薦！"
        ],
        feature: "最推薦的模式！結合蒸氣與氣炸，做出真正外酥內多汁的完美烤全雞。"
      },
      airFry: {
        temp: "180°C",
        time: "40-45 分鐘",
        prep: "全雞醃製，表皮完全擦乾，可噴少許食用油，烤出來更金黃。",
        steps: [
          `放入炸籃，按面板上的 ${KEY_MENU} 選擇【氣炸】模式，按 ${KEY_TEMP} 設定 180°C，按 ${KEY_TIME} 設定 40 分鐘，最後按下 ${KEY_PLAY}。`,
          "高速氣炸熱風吹拂，海星底盤反射氣流，將多餘的雞油逼出並滴落至籃底。",
          `隨時點亮 ${KEY_LIGHT} 透過「透視窗」觀察上色狀態，確保雞翅尖與雞腿部不會過度烤焦。`,
          "出爐的烤雞外皮香脆，油脂被逼出大半，吃起來爽口不油膩。"
        ],
        feature: "氣炸模式能最大程度逼出雞肉油脂，皮脆香濃，適合喜歡香脆口感的長輩。"
      }
    }
  },
  codfish: {
    name: "清蒸/烤鱈魚 (扁鱈)",
    icon: "🐟",
    desc: "無刺細緻，最適合長輩的營養魚肉",
    modes: {
      steam: {
        temp: "100°C",
        time: "12-15 分鐘",
        prep: "鱈魚排洗淨擦乾，放上薑絲、蔥段，淋上 1 大匙清醬油與少許米酒。",
        steps: [
          "水箱加滿水。將鱈魚排放在耐熱盤中，直接放入 7.2L 炸籃。",
          `按面板上的 ${KEY_MENU} 選擇【蒸】模式，按 ${KEY_TEMP} 設定 100°C，按 ${KEY_TIME} 設定 12 分鐘，最後按下 ${KEY_PLAY}。`,
          `按面板上的 ${KEY_LIGHT} 鍵，透過「蒸氣透視窗」觀察鱈魚肉是否從半透明轉為雪白，即代表熟透。`,
          "出爐後撒上新鮮綠蔥絲，魚肉如同豆腐般鮮嫩，飽含魚汁，營養滿分！"
        ],
        feature: "純蒸模式最適合料理細嫩的魚肉，保留完整的魚油營養與滑嫩口感。"
      },
      steamFry: {
        temp: "165°C",
        time: "15 分鐘",
        prep: "鱈魚兩面抹少許鹽、白胡椒粉，噴上極少許油以防魚皮黏連。",
        steps: [
          `水箱加滿水。將鱈魚放入炸籃，按面板上的 ${KEY_MENU} 選擇【蒸炸】模式，按 ${KEY_TEMP} 設定 165°C，按 ${KEY_TIME} 設定 15 分鐘，最後按下 ${KEY_PLAY}。`,
          "蒸炸技術會先利用溫和蒸氣熟化內部，再以氣炸風乾表面，魚皮會呈現微微的金黃色，但肉質依然水嫩。",
          "不需要手動翻面，海星底盤會讓魚肉上下均勻熟成，保障長輩安全。",
          "出爐後外皮帶有香氣，內部鮮嫩多汁，沒有油煎的油煙味。"
        ],
        feature: "適合想吃點酥香，但又怕純氣炸太乾、太硬的長輩。"
      },
      airFry: {
        temp: "180°C",
        time: "15 分鐘",
        prep: "鱈魚表面擦乾，抹上薄薄的鹽，沾上一層極薄的太白粉或麵粉，噴灑少許油。",
        steps: [
          `放入炸籃，按面板上的 ${KEY_MENU} 選擇【氣炸】模式，按 ${KEY_TEMP} 設定 180°C，按 ${KEY_TIME} 設定 15 分鐘，最後按下 ${KEY_PLAY}。`,
          "高速旋風熱風會迅速將魚表面的麵衣炸酥，鎖住內部肉質。",
          `透過「透視窗」並按下 ${KEY_LIGHT} 鍵觀察，魚片邊緣轉為金黃酥脆即可出爐。`,
          "做出類似無油炸魚排的效果，外香脆內細緻，香氣鋪鼻。"
        ],
        feature: "氣炸能做出酥脆金黃的魚排口感，健康無油煙，大人小孩都愛。"
      }
    }
  },
  chickenWings: {
    name: "美味雞翅 / 雞腿",
    icon: "🐔",
    desc: "長輩小點心，軟嫩好啃食",
    modes: {
      steam: {
        temp: "100°C",
        time: "18-20 分鐘",
        prep: "二節翅或小棒腿洗淨，以蒜頭、醬油、香油醃製 15 分鐘。",
        steps: [
          "水箱加滿水。將雞翅平鋪放入炸籃，不要重疊以利蒸氣循環。",
          `按面板上的 ${KEY_MENU} 選擇【蒸】模式，按 ${KEY_TEMP} 設定 100°C，按 ${KEY_TIME} 設定 18 分鐘，最後按下 ${KEY_PLAY}。`,
          `隨時點亮面板上的 ${KEY_LIGHT}，透過「蒸氣透視窗」可見雞翅逐漸膨脹熟化，蒸氣鎖水。`,
          "蒸好後皮Q肉嫩，骨肉極易分離，對牙口不好的長輩極為友善！"
        ],
        feature: "蒸雞翅口感像港式點心，不燥熱、不上火，非常清爽。"
      },
      steamFry: {
        temp: "175°C",
        time: "20 分鐘",
        prep: "二節翅醃製，瀝乾多餘醬汁，均勻平放入 7.2L 炸籃中。",
        steps: [
          `水箱加滿水。將雞翅放入炸籃，按面板上的 ${KEY_MENU} 選擇【蒸炸】模式，按 ${KEY_TEMP} 設定 175°C，按 ${KEY_TIME} 設定 20 分鐘，最後按下 ${KEY_PLAY}。`,
          `自動切換蒸氣與熱風。可按下 ${KEY_LIGHT} 鍵透過「透視窗」看見雞翅皮逐漸收縮並冒出小油泡，省心方便。`,
          "不需要拉開翻面，海星底盤受熱超均勻。",
          "咬下時先是外皮微脆，接著是滿滿的雞汁，完全不油膩。"
        ],
        feature: "完美平衡！既有氣炸的焦香脆皮，又能保有蒸煮的軟嫩多汁。"
      },
      airFry: {
        temp: "180°C",
        time: "18 分鐘",
        prep: "二節翅醃製，表面拍上薄薄的黑胡椒，均勻平放於炸籃。",
        steps: [
          `將雞翅放入炸籃，按面板上的 ${KEY_MENU} 選擇【氣炸】模式，按 ${KEY_TEMP} 設定 180°C，按 ${KEY_TIME} 設定 18 分鐘，最後按下 ${KEY_PLAY}。`,
          "經典海星底盤氣流反射，強烈熱風迅速逼油，雞翅表面呈現漂亮的紅褐色。",
          `隨時點亮 ${KEY_LIGHT} 透過「透視窗」觀察上色狀態，表皮呈金黃色即可出爐。`
        ],
        feature: "純氣炸油分最少，皮最香脆，是最經典的烤雞翅風味。"
      }
    }
  },
  vegetables: {
    name: "健康綠色蔬菜 / 花椰菜",
    icon: "🥦",
    desc: "保色保水，保留最多維生素",
    modes: {
      steam: {
        temp: "100°C",
        time: "6-8 分鐘",
        prep: "綠花椰菜或綠色蔬菜切小朵洗淨，加少許鹽與香油稍微抓勻。",
        steps: [
          "水箱加滿水。將蔬菜放入耐熱盤，直接鋪入 7.2L 炸籃。",
          `按面板上的 ${KEY_MENU} 選擇【蒸】模式，按 ${KEY_TEMP} 設定 100°C，按 ${KEY_TIME} 設定 6-8 分鐘，最後按下 ${KEY_PLAY}。`,
          `透過「蒸氣透視窗」並點亮 ${KEY_LIGHT} 觀察，蔬菜一直保持鮮綠，沒有變黃。`,
          "出爐後青翠甜美，沒有水煮的水溶性維生素流失，保留最多營養！"
        ],
        feature: "蒸模式是料理綠色蔬菜的首選，保證青翠、香甜且不變黃。"
      },
      steamFry: {
        temp: "150°C",
        time: "10 分鐘",
        prep: "鮮香菇、綜合蔬菜切塊，拌入少許橄欖油、鹽與黑胡椒。",
        steps: [
          `水箱加滿水。將蔬菜鋪入炸籃，按面板上的 ${KEY_MENU} 選擇【蒸炸】模式，按 ${KEY_TEMP} 設定 150°C，按 ${KEY_TIME} 設定 10 分鐘，最後按下 ${KEY_PLAY}。`,
          "高溫蒸氣會先讓蔬菜吸飽水分，隨後氣炸微烤表皮，鎖死甜味。",
          `透過「透視窗」並按 ${KEY_LIGHT} 觀察，蔬菜水分不流失，表面微微上色。`
        ],
        feature: "適合料理香菇、玉米筍、蘆筍，能做出溫沙拉烤蔬菜的精緻口感。"
      },
      airFry: {
        temp: "160°C",
        time: "8-10 分鐘",
        prep: "花椰菜或綜合菇類拌入少許油、蒜片與鹽，鋪入炸籃。",
        steps: [
          `將蔬菜鋪入炸籃，按面板上的 ${KEY_MENU} 選擇【氣炸】模式，按 ${KEY_TEMP} 設定 160°C，按 ${KEY_TIME} 設定 8 分鐘，最後按下 ${KEY_PLAY}。`,
          "高速熱風烘烤，蔬菜邊緣會有些許脫水焦脆，呈現類似乾煸的特殊風味。",
          `透過「透視窗」並按 ${KEY_LIGHT} 緊盯，避免葉菜類過度烤焦變黑。`
        ],
        feature: "氣炸蔬菜口感爽脆，香氣濃，但需要注意油量與溫度避免過乾。"
      }
    }
  }
};

// Application State
let currentMode = "steam"; // Default mode
let activeSpeech = null; // TTS Synthesis utterance
let isSpeaking = false;

// DOM Elements
const sizeBtns = document.querySelectorAll(".size-btn");
const modeCards = document.querySelectorAll(".mode-card");
const ingredientsGrid = document.querySelector(".ingredients-grid");
const recipeModal = document.getElementById("recipeModal");
const closeModalBtn = document.getElementById("closeModal");
const readAloudBtn = document.getElementById("readAloudBtn");

// Initialize Website
document.addEventListener("DOMContentLoaded", () => {
  // Set default size to Large for seniors
  changeTextSize("large");
  renderIngredients();
  setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
  // Text Size control
  sizeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      sizeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      changeTextSize(btn.dataset.size);
    });
  });

  // Cooking Mode control
  modeCards.forEach(card => {
    card.addEventListener("click", () => {
      modeCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      currentMode = card.dataset.mode;
      renderIngredients();
      
      // Accessibility audio cue
      const modeNames = { steam: "蒸氣", steamFry: "蒸炸", airFry: "氣炸" };
      speakText(`切換到 ${modeNames[currentMode]} 模式`);
    });
  });

  // Close recipe modal
  closeModalBtn.addEventListener("click", () => {
    recipeModal.classList.remove("open");
    stopSpeaking();
  });

  // Close modal when clicking outside content
  recipeModal.addEventListener("click", (e) => {
    if (e.target === recipeModal) {
      recipeModal.classList.remove("open");
      stopSpeaking();
    }
  });

  // TTS Read Aloud control
  readAloudBtn.addEventListener("click", () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      startSpeakingRecipe();
    }
  });
}

// Change Text Size
function changeTextSize(size) {
  document.body.className = ""; // Clear existing size class
  document.body.classList.add(`size-${size}`);
  
  // Highlight correct button just in case
  sizeBtns.forEach(btn => {
    if (btn.dataset.size === size) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// Render Ingredient Cards based on Current Mode
function renderIngredients() {
  ingredientsGrid.innerHTML = "";
  
  const modeNames = { steam: "蒸氣", steamFry: "蒸氣 + 氣炸", airFry: "熱風氣炸" };
  
  Object.keys(recipes).forEach(key => {
    const item = recipes[key];
    const modeDetails = item.modes[currentMode];
    
    const card = document.createElement("div");
    card.className = "ingredient-card";
    card.innerHTML = `
      <div class="ingredient-avatar">${item.icon}</div>
      <div class="ingredient-info">
        <h3 class="ingredient-title">${item.name}</h3>
        <p class="ingredient-meta">建議：<strong>${modeDetails.temp} / ${modeDetails.time}</strong></p>
        <p class="ingredient-meta" style="font-size: 0.9em; margin-top: 4px;">(${modeNames[currentMode]}模式)</p>
      </div>
    `;
    
    card.addEventListener("click", () => {
      openRecipeModal(key);
    });
    
    ingredientsGrid.appendChild(card);
  });
}

// Open Recipe Detail Modal
function openRecipeModal(recipeKey) {
  const item = recipes[recipeKey];
  const modeDetails = item.modes[currentMode];
  
  const modeNames = { steam: "【純蒸】健康無油", steamFry: "【蒸炸】外酥內嫩", airFry: "【氣炸】香脆逼油" };
  
  // Update Modal Content
  document.getElementById("modalTag").innerText = modeNames[currentMode];
  document.getElementById("modalTitle").innerText = item.name;
  document.getElementById("modalTemp").innerText = modeDetails.temp;
  document.getElementById("modalTime").innerText = modeDetails.time;
  document.getElementById("modalPrep").innerText = modeDetails.prep;
  document.getElementById("modalFeatureText").innerText = modeDetails.feature;
  
  // Render Steps
  const stepsList = document.getElementById("modalSteps");
  stepsList.innerHTML = "";
  modeDetails.steps.forEach((step, index) => {
    const li = document.createElement("li");
    li.className = "step-item";
    li.innerHTML = `
      <div class="step-num">${index + 1}</div>
      <div class="step-text">${step}</div>
    `;
    stepsList.appendChild(li);
  });

  // Open Modal
  recipeModal.classList.add("open");
  
  // Keep track of active recipe data for TTS
  recipeModal.dataset.activeKey = recipeKey;
}

// HTML Strip Helper to convert SVG buttons to plain text for Speech Synthesis
function stripHtml(html) {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
}

// Text-to-Speech (TTS) Logic
function speakText(text, onEndCallback = null) {
  if (!("speechSynthesis" in window)) {
    alert("您的瀏覽器不支援語音朗讀功能。建議使用 Chrome 瀏覽器！");
    return;
  }
  
  window.speechSynthesis.cancel(); // Stop any ongoing speech
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-TW";
  utterance.rate = 0.85; // Slightly slower for elderly comprehension
  utterance.pitch = 1.0;
  
  utterance.onend = () => {
    if (onEndCallback) onEndCallback();
  };
  
  utterance.onerror = (e) => {
    console.error("TTS Error:", e);
    if (onEndCallback) onEndCallback();
  };
  
  activeSpeech = utterance;
  window.speechSynthesis.speak(utterance);
}

function startSpeakingRecipe() {
  const recipeKey = recipeModal.dataset.activeKey;
  if (!recipeKey) return;
  
  const item = recipes[recipeKey];
  const modeDetails = item.modes[currentMode];
  const modeNames = { steam: "純蒸", steamFry: "蒸炸", airFry: "氣炸" };
  
  // Construct complete text to read (clean symbols like ☰, 🌡️, ⏱️, ⏯, 💡 for natural voice)
  let textToRead = `接下來為您介紹，使用${modeNames[currentMode]}模式，料理 ${item.name}。`;
  textToRead += `建議設定溫度為 ${modeDetails.temp}，時間為 ${modeDetails.time}。`;
  textToRead += `食材準備步驟：${modeDetails.prep}`;
  
  modeDetails.steps.forEach((step, index) => {
    // Strip HTML/SVG tags to only read out text like "選單按鈕" / "啟動按鈕"
    let voiceStep = stripHtml(step)
      .replace(/選單/g, "選單按鈕")
      .replace(/溫度/g, "溫度按鈕")
      .replace(/時間/g, "時間按鈕")
      .replace(/啟動/g, "啟動按鈕")
      .replace(/照明燈/g, "照明燈按鈕");
      
    textToRead += `第 ${index + 1} 步：${voiceStep}。`;
  });
  
  textToRead += `本料理特色是：${modeDetails.feature}。`;

  // Update button visual state
  isSpeaking = true;
  readAloudBtn.classList.add("playing");
  readAloudBtn.innerHTML = `<span>停止播放</span> ⏹️`;
  
  speakText(textToRead, () => {
    // Reset state on end
    stopSpeaking();
  });
}

function stopSpeaking() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  readAloudBtn.classList.remove("playing");
  readAloudBtn.innerHTML = `<span>唸給我聽</span> 🔊`;
}
