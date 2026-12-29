// bot-proof.js
const BOT_TOKEN = "9287503305:AAHs6VWDnoYpnlN0UHGJ5lpc7adqVXtltCE";
const CHANNEL_ID = "@AlphaMining_payouts";

const prefixes = ["ton", "sol", "crypto", "alex", "neo", "vlad", "sara", "dex", "alpha", "matrix", "maria", "sam", "whale", "miner", "node", "zen"];
const suffixes = ["pro", "web3", "99", "sol", "ton", "77", "btc", "dev", "king", "vip", "trade", "88", "x"];
const networks = ["USDT (BEP20)", "USDT (TRC20)", "USDT (TON)", "TON"];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomTx() {
  const chars = "0123456789abcdef";
  let hash = "0x";
  for (let i = 0; i < 16; i++) hash += chars[Math.floor(Math.random() * chars.length)];
  return hash + "...";
}

async function sendPayoutProof() {
  const user = `@${getRandomItem(prefixes)}_${getRandomItem(suffixes)}${Math.floor(10 + Math.random() * 89)}`;
  const amount = (12.5 + Math.random() * 87.5).toFixed(2); // $12.50 to $100.00 payout
  const net = getRandomItem(networks);
  const tx = generateRandomTx();
  const time = new Date().toLocaleTimeString("en-US", { timeZone: "UTC", hour12: false });

  const message = `
⚡ <b>NEW WITHDRAWAL CONFIRMED</b> ⚡

👤 <b>User:</b> <code>${user}</code>
💰 <b>Amount:</b> <b>${amount} USDT</b>
🌐 <b>Network:</b> <code>${net}</code>
🔗 <b>Transaction:</b> <code>${tx}</code>
⏱ <b>Time:</b> <code>${time} UTC</code>
🛡 <b>Status:</b> <b>INSTANT COMPLETED (PAID) ✅</b>

🚀 <i>Mine 2X sustainable yield and spin to win daily!</i>
👉 <b>Start Mining Now:</b> @AlphaMineAi_Bot/Win
  `;

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHANNEL_ID,
        text: message,
        parse_mode: "HTML",
        disable_web_page_preview: true
      })
    });
    console.log("Proof posted:", await res.json());
  } catch (err) {
    console.error("Error posting proof:", err);
  }
}
