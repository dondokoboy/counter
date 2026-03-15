// 1. HTML要素を取得
const countDisplay = document.getElementById("countDisplay");
const incrementBtn = document.getElementById("incrementBtn");
const resetBtn = document.getElementById("resetBtn");

// 2. カウント用の変数
let count = 0;

// 3. +1ボタンがクリックされたときの処理
incrementBtn.addEventListener("click", () => {
  count++; // カウントを1増やす
  countDisplay.textContent = count; // 画面に表示
});

// 4. リセットボタンがクリックされたときの処理
resetBtn.addEventListener("click", () => {
  count = 0; // カウントを0に戻す
  countDisplay.textContent = count; // 画面に表示
});
