"use strict";

// おみくじ結果のデータです。
// 日替わり結果や限定画像を追加するときは、まずこの配列を編集してください。
const fortunes = [
  {
    title: "大吉",
    image: "images/daikichi.png",
    reading: "今日は最高の流れが来てる日。迷っていたことも、一歩踏み出すことで大きく進みそう。",
    comment: "「今日は強気でいけ。ラグナが背中を押してやる。」"
  },
  {
    title: "吉",
    image: "images/kichi.png",
    reading: "全体的に安定した良い日。焦らず、自分のペースで進めることで良い結果につながりそう。",
    comment: "「無理に急がなくていい。お前のペースでちゃんと進んでる。」"
  },
  {
    title: "中吉",
    image: "images/chukichi.png",
    reading: "小さなチャンスが見つかる日。人との会話や、何気ない出来事にヒントが隠れていそう。",
    comment: "「今日は周りをよく見てみろ。意外なところに答えがある。」"
  },
  {
    title: "小吉",
    image: "images/shokichi.png",
    reading: "大きな変化よりも、日々の積み重ねが大事な日。丁寧に過ごすことで運気が上がりそう。",
    comment: "「派手じゃなくていい。今日の一歩が、未来を変える。」"
  },
  {
    title: "凶",
    image: "images/kyo.png",
    reading: "少し注意が必要な日。焦って判断するとミスにつながりやすいので、深呼吸して落ち着いて行動しよう。",
    comment: "「大丈夫だ。悪い日じゃない。慎重にいけば乗り越えられる。」"
  },
  {
    title: "大凶",
    image: "images/daikyo.png",
    reading: "今日は無理をしすぎない方が良い日。休むこと、立ち止まることも大切な選択。",
    comment: "「今日は守りでいい。ラグナがそばにいるから、焦るな。」"
  }
];

const startScreen = document.getElementById("start-screen");
const drawScreen = document.getElementById("draw-screen");
const resultScreen = document.getElementById("result-screen");
const redrawButton = document.getElementById("redraw-button");
const fortuneTitle = document.getElementById("fortune-title");
const fortuneImage = document.getElementById("fortune-image");
const imageFallback = document.getElementById("image-fallback");
const fortuneReading = document.getElementById("fortune-reading");
const fortuneComment = document.getElementById("fortune-comment");
const startDelay = 900;
const ritualDuration = 1700;
let drawTimerId = null;

// 今回は完全ランダム抽選です。
// 将来「日替わり」にする場合は、この関数を日付ベースの選択に差し替えます。
function pickRandomFortune() {
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  return fortunes[randomIndex];
}

function showScreen(activeScreen) {
  startScreen.classList.toggle("screen-active", activeScreen === startScreen);
  drawScreen.classList.toggle("screen-active", activeScreen === drawScreen);
  resultScreen.classList.toggle("screen-active", activeScreen === resultScreen);
}

function resetImageState() {
  fortuneImage.classList.remove("is-hidden");
  imageFallback.classList.remove("is-visible");
}

function showImageFallback() {
  fortuneImage.classList.add("is-hidden");
  imageFallback.classList.add("is-visible");
}

function restartResultAnimation() {
  resultScreen.classList.remove("result-pop");
  void resultScreen.offsetWidth;
  resultScreen.classList.add("result-pop");
}

function renderFortune(fortune) {
  fortuneTitle.textContent = fortune.title;
  fortuneReading.textContent = fortune.reading;
  fortuneComment.textContent = fortune.comment;

  resetImageState();
  fortuneImage.alt = `${fortune.title}の運勢画像`;
  fortuneImage.src = fortune.image;

  restartResultAnimation();
  showScreen(resultScreen);
}

function drawFortune() {
  window.clearTimeout(drawTimerId);
  showScreen(drawScreen);

  drawTimerId = window.setTimeout(() => {
    const fortune = pickRandomFortune();
    renderFortune(fortune);
  }, ritualDuration);
}

function autoStartFortune() {
  drawTimerId = window.setTimeout(drawFortune, startDelay);
}

function redrawFortune() {
  drawFortune();
}

document.addEventListener("DOMContentLoaded", autoStartFortune);
redrawButton.addEventListener("click", redrawFortune);
fortuneImage.addEventListener("error", showImageFallback);
