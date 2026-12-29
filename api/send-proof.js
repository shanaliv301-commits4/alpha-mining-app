// api/send-proof.js
export default async function handler(req, res) {
  const BOT_TOKEN = "9287503305:AAHs6VWDnoYpnlN0UHGJ5lpc7adqVXtltCE";
  const CHANNEL_ID = "@AlphaMining_payouts";

  const prefixes = ["ton", "sol", "crypto", "alex", "neo", "vlad", "sara", "dex", "alpha", "matrix", "maria", "sam", "whale", "miner", "node", "zen", "hamza", "usman", "zain", "ali", "john", "mike"];
  const suffixes = ["pro", "web3", "99", "sol", "ton", "77", "btc", "dev", "king", "vip", "trade", "88", "x", "01", "24"];
  const networks = ["USDT (BEP20)", "USDT (TRC20)", "USDT (TON)", "TON"];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Random masked username (end par *** laga hoga)
  const rawUser = `${pick(prefixes)}_${pick(suffixes)}${Math.floor(10 + Math.random() * 89)}`;
  const maskedUser = `@${rawUser.slice(0, 6)}***`;

  // Random masked transaction hash (end par *** laga hoga)
  const chars = "0123456789abcdef";
  let tx = "0x";
  for (let i = 0; i < 12; i++) {
    tx += chars[Math.floor(Math.random() * chars.length)];
  }
  tx += "***";

  const amount = (12.5 + Math.random() * 87.5).toFixed(2);
  const net = pick(networks);
  const time = new Date().toLocaleTimeString("en-US", { timeZone: "UTC", hour12: false });

  const message = `
⚡ <b>NEW WITHDRAWAL CONFIRMED</b> ⚡

👤 <b>User:</b> <code>${maskedUser}</code>
💰 <b>Amount:</b> <b>${amount} USDT</b>
🌐 <b>Network:</b> <code>${net}</code>
🔗 <b>Transaction:</b> <code>${tx}</code>
⏱ <b>Time:</b> <code>${time} UTC</code>
🛡 <b>Status:</b> <b>INSTANT COMPLETED (PAID) ✅</b>

🚀 <i>Mine 2X sustainable yield and spin to win daily!</i>
👉 <b>Start Mining Now:</b> @AlphaMineAi_Bot/Win
  `;

  try {
    const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHANNEL_ID,
        text: message,
        parse_mode: "HTML",
        disable_web_page_preview: true
      })
    });
    const data = await r.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
