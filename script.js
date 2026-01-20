const envelope = document.getElementById("envelope");
const flap = document.querySelector(".flap");
const letter = document.getElementById("letter");
const sound = document.getElementById("openSound");
const extra = document.getElementById("extra");

let opened = false;
let stage = 0; // 0=question, 1=appreciation, 2=certificate

// FLOATING HEARTS
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "💚" : "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-50px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}
setInterval(createHeart, 500);

// OPEN ENVELOPE
function openEnvelope() {
  if (opened) return;
  opened = true;

  envelope.classList.add("wiggle");
  sound.play();

  setTimeout(() => flap.classList.add("open"), 200);

  setTimeout(() => {
    letter.classList.add("show");
    envelope.style.display = "none";
  }, 700);
}

// NO
function sayNo() {
  extra.innerHTML = "<p>😢 Try again?</p>";
}

// YES → Appreciation Letter → Certificate automatically
function sayYes() {
  if (stage === 0) {
    // Appreciation message
    letter.innerHTML = `
      <h2>Yay! A yes! 💚💗</h2>
      <p>Thank you for choosing me! I really appreciate you and everything you do. You make my world brighter every day! 💖</p>
      <p class="signature">Love,<br>Jedi 💗</p>
    `;
    stage = 1;

    // Automatically show certificate after 3 seconds
    setTimeout(showCertificate, 3000);
  }
}

// Show certificate
function showCertificate() {
  if (stage === 1) {
    letter.innerHTML = `
      <div class="certificate">
        <h3>💌 Valentine Certificate 💌</h3>
        <p>This certifies that</p>
        <h2>Faye 💚</h2>
        <p>is officially the Valentine of</p>
        <h2>Jedi 💗</h2>
        <p>Signed with love & chaos</p>
      </div>
    `;
    stage = 2;
    explodeHearts();
  }
}

// HEARTS ON CERTIFICATE
function explodeHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "💚" : "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "60vh";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }
}