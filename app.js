let questions = [
  {
    question: "في أي عام اكتشف كريستوفر كولومبوس أمريكا؟",
    options: ["1492", "1500", "1485", "1512"],
    answer: "1492",
  },
  {
    question: "من هو أول خليفة للمسلمين بعد وفاة النبي محمد ﷺ؟",
    options: [
      "عمر بن الخطاب",
      "أبو بكر الصديق",
      "عثمان بن عفان",
      "علي بن أبي طالب",
    ],
    answer: "أبو بكر الصديق",
  },
  {
    question: "في أي سنة حدثت الثورة الفرنسية؟",
    options: ["1789", "1776", "1804", "1799"],
    answer: "1789",
  },
  {
    question: "ما اسم أول إمبراطور روماني؟",
    options: ["يوليوس قيصر", "أغسطس", "نيرون", "تيبيريوس"],
    answer: "أغسطس",
  },
  {
    question: "أي حضارة بنت الأهرامات في مصر؟",
    options: ["الإغريق", "الفراعنة", "الرومان", "الفرس"],
    answer: "الفراعنة",
  },
  {
    question: "من كتب القرآن الكريم؟",
    options: [
      "النبي محمد ﷺ",
      "أبو بكر الصديق",
      "عمر بن الخطاب",
      "عثمان بن عفان",
    ],
    answer: "النبي محمد ﷺ",
  },
  {
    question: "في أي عام انهار الإمبراطورية العثمانية رسمياً؟",
    options: ["1922", "1918", "1930", "1920"],
    answer: "1922",
  },
  {
    question: "من هو القائد الذي هزم نابليون في معركة واترلو؟",
    options: [
      "دوك ويلينغتون",
      "الأمير فلاديمير",
      "ألكسندر الأكبر",
      "هوبيرت لي",
    ],
    answer: "دوك ويلينغتون",
  },
  {
    question: "ما اسم الحرب التي دارت بين الشمال والجنوب في أمريكا؟",
    options: [
      "الحرب العالمية الأولى",
      "الحرب الأهلية الأمريكية",
      "الحرب الفرنسية",
      "الحرب الباردة",
    ],
    answer: "الحرب الأهلية الأمريكية",
  },
  {
    question: "أي حضارة قديمة استخدمت الكتابة المسمارية؟",
    options: ["السومريون", "الإغريق", "المصريون", "الفينيقيون"],
    answer: "السومريون",
  },
];

let result = 0;
let bestresult = 0;

// لو ما فيه قيمة مخزنة في localStorage
if (!localStorage.getItem("best")) {
  localStorage.setItem("best", JSON.stringify(0));
}

let qstNum = 0;
const qst = document.querySelector("#question");
const optList = document.querySelector("#options");
let options = optList.querySelectorAll("li");

newQst();

function newQst() {
  qst.textContent = questions[qstNum].question;
  options.forEach((element, index) => {
    element.textContent = questions[qstNum].options[index];
  });
  qstNum++;
}

let nextbtn = document.querySelector("#next-btn");

nextbtn.addEventListener("click", () => {
  // تحقق إذا المستخدم لم يختار أي إجابة
  const unanswered = Array.from(options).every(
    (li) => li.style.pointerEvents !== "none"
  );

  if (unanswered) {
    alert("يرجى اختيار إجابة قبل الانتقال للسؤال التالي!");
    return; // إيقاف الانتقال للسؤال التالي
  }

  // إذا تم اختيار إجابة
  if (qstNum !== 10) {
    newQst();
    document.querySelector(".count").textContent = `${qstNum}/10`;
  } else {
    document.querySelector("#quiz-box").classList.add("hidden");
    document.querySelector("#result-box").classList.remove("hidden");

    document.querySelector(
      "#score-text"
    ).textContent = `لقد حصلت على ${result} من 10`;

    let best = JSON.parse(localStorage.getItem("best"));

    if (result > best) {
      localStorage.setItem("best", JSON.stringify(result));
      best = result;
    }

    document.querySelector("#best-score").textContent = `أفضل نتيجة: ${best}`;
  }

  // إعادة تفعيل الخيارات وتصفير ألوانها للسؤال التالي
  options.forEach((li) => {
    li.style.background = "rgba(33, 38, 45, 1)";
    li.style.pointerEvents = "all";
  });
});

// اختيار اجابة
optList.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() === "li") {
    const currentQst = questions[qstNum - 1];

    if (e.target.textContent === currentQst.answer) {
      e.target.style.background = "green"; // ✅ صح
      result++;
    } else {
      e.target.style.background = "red"; // ❌ خطأ
      options.forEach((element) => {
        if (element.textContent === currentQst.answer) {
          element.style.background = "green"; // إظهار الصحيح
        }
      });
    }

    // تعطيل جميع الخيارات بعد الاختيار
    options.forEach((li) => {
      li.style.pointerEvents = "none";
    });
  }
});

// تابع الاعادة
function refresh() {
  qstNum = 0;
  result = 0;
  newQst();
}

document.querySelector(".refreshimg").addEventListener("click", () => {
  refresh();
  document.querySelector(".count").textContent = `${qstNum}/10`;
  document.querySelector("#quiz-box").classList.remove("hidden");
  document.querySelector("#result-box").classList.add("hidden");
});

document.querySelector("#retry-btn").addEventListener("click", () => {
  refresh();
  document.querySelector(".count").textContent = `${qstNum}/10`;
  document.querySelector("#quiz-box").classList.remove("hidden");
  document.querySelector("#result-box").classList.add("hidden");
});
