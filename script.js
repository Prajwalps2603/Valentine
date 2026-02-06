let currentScreen = 0;
let stars = [];
let shootingStars = [];
let noButtonPosition = { top: '60%', left: '60%' };
let hearts = [];
let currentLanguage = 0;
let openGift = null;
let userMessage = '';
let wish = '';
let showShootingStar = false;

const languages = [
    'I Love You', 'Te Amo', 'Je t\'aime', 'Ich liebe dich',
    'Ti amo', '愛してる', '사랑해', 'Я тебя люблю',
    'Σ\'αγαπώ', 'אני אוהב אותך', 'Ek het jou lief', 'Mahal kita'
];

const giftContents = {
    1: {
        title: "A Letter For You",
        content: `My Dearest Love,

I still remember the first time I saw you. Time seemed to stop, and in that moment, I knew my life was about to change forever. Every little thing about you captivates me - the way you smile, the sound of your laugh, the kindness in your eyes.

You are the most beautiful person I've ever known, not just in appearance, but in spirit. Your compassion, your strength, your genuine heart - these are the things that made me fall deeply in love with you.

Every moment with you is a treasure. Every conversation, every laugh, every shared silence - they all mean the world to me. You've become my favorite person, my best friend, my everything.

I promise to cherish you, to support your dreams, to be there through every high and low. I promise to make you laugh, to hold you when you cry, to celebrate your victories and help shoulder your burdens.

You deserve the world, and I want to spend my life trying to give it to you.

Forever yours,
With all my love`
    },
    2: {
        photos: [
            { id: 1, color: '#FF6B9D', label: 'Our First Memory' },
            { id: 2, color: '#C44569', label: 'Beautiful Moment' },
            { id: 3, color: '#F8B500', label: 'Special Day' },
            { id: 4, color: '#E55D87', label: 'Unforgettable' },
            { id: 5, color: '#5F27CD', label: 'Together Forever' },
            { id: 6, color: '#00D2FF', label: 'Love & Joy' }
        ]
    }
};

// Initialize app
function init() {
    renderScreen();
}

// Move to next screen
function goToScreen(screenNumber) {
    currentScreen = screenNumber;
    renderScreen();

    // Screen-specific initialization
    if (currentScreen === 1) {
        initStars();
    } else if (currentScreen === 5) {
        initFallingHearts();
    } else if (currentScreen === 6) {
        startLanguageRotation();
    }
}

// Initialize stars
function initStars() {
    stars = [];
    for (let i = 0; i < 250; i++) {
        stars.push({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 0.5,
            brightness: Math.random() * 0.7 + 0.3,
            delay: i * 0.008,
            duration: Math.random() * 3 + 2
        });
    }

    // Add shooting stars periodically
    setInterval(() => {
        if (currentScreen === 1) {
            const shootingStar = {
                id: Date.now() + Math.random(),
                startX: Math.random() * 100,
                startY: Math.random() * 40
            };
            const starEl = document.createElement('div');
            starEl.className = 'shooting-star-trail';
            starEl.style.left = shootingStar.startX + '%';
            starEl.style.top = shootingStar.startY + '%';
            document.querySelector('.stars-container').appendChild(starEl);
            setTimeout(() => starEl.remove(), 1500);
        }
    }, 1500);

    renderScreen();
}

// Initialize falling hearts
function initFallingHearts() {
    const interval = setInterval(() => {
        if (currentScreen === 5) {
            const heart = {
                id: Date.now() + Math.random(),
                x: Math.random() * 100,
                duration: Math.random() * 3 + 3,
                size: Math.random() * 30 + 20
            };
            hearts.push(heart);

            const heartEl = document.createElement('div');
            heartEl.className = 'falling-heart';
            heartEl.innerHTML = '❤';
            heartEl.style.left = heart.x + '%';
            heartEl.style.fontSize = heart.size + 'px';
            heartEl.style.animationDuration = heart.duration + 's';
            document.querySelector('.hearts-celebration').appendChild(heartEl);

            setTimeout(() => heartEl.remove(), heart.duration * 1000);
        }
    }, 150);

    setTimeout(() => clearInterval(interval), 6000);
}

// Language rotation
function startLanguageRotation() {
    setInterval(() => {
        if (currentScreen === 6) {
            currentLanguage = (currentLanguage + 1) % languages.length;
            const loveText = document.querySelector('.love-text');
            if (loveText) {
                loveText.textContent = languages[currentLanguage];
            }
        }
    }, 1000);
}

// Move No button
function moveNoButton() {
    noButtonPosition = {
        top: Math.random() * 70 + 10 + '%',
        left: Math.random() * 70 + 10 + '%'
    };
    const noBtn = document.querySelector('.no-btn');
    if (noBtn) {
        noBtn.style.top = noButtonPosition.top;
        noBtn.style.left = noButtonPosition.left;
    }
}

// Open gift modal
function openGiftModal(giftNumber) {
    openGift = giftNumber;
    renderGiftModal();
}

// Close gift modal
function closeGiftModal() {
    openGift = null;
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

// Render gift modal
function renderGiftModal() {
    const existingModal = document.querySelector('.modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) closeGiftModal();
    };

    let content = '';

    if (openGift === 1) {
        content = `
            <div class="modal-content letter-modal" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeGiftModal()">✕</button>
                <div class="letter-paper">
                    <h3 class="letter-title">${giftContents[1].title}</h3>
                    <div class="letter-body">${giftContents[1].content}</div>
                </div>
            </div>
        `;
    } else if (openGift === 2) {
        const photosHtml = giftContents[2].photos.map(photo => `
            <div class="photo-frame" style="background: linear-gradient(135deg, ${photo.color} 0%, ${photo.color}dd 100%)">
                <div class="photo-content">
                    <p class="photo-label">${photo.label}</p>
                    <small>Replace with your photo</small>
                </div>
            </div>
        `).join('');

        content = `
            <div class="modal-content photos-modal" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeGiftModal()">✕</button>
                <div class="photos-gallery">
                    ${photosHtml}
                </div>
            </div>
        `;
    } else if (openGift === 3) {
        content = `
            <div class="modal-content rose-modal" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeGiftModal()">✕</button>
                <div class="rose-display">
                    <div class="rose-bloom">
                        <div class="rose-center"></div>
                        <div class="rose-petals">
                            ${Array(8).fill(0).map((_, i) => `
                                <div class="petal" style="transform: rotate(${i * 45}deg)"></div>
                            `).join('')}
                        </div>
                        <div class="rose-stem">
                            <div class="rose-leaf left"></div>
                            <div class="rose-leaf right"></div>
                        </div>
                    </div>
                    <p class="rose-message">For you, my dearest love 🌹</p>
                </div>
            </div>
        `;
    } else if (openGift === 4) {
        content = `
            <div class="modal-content timeline-modal" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeGiftModal()">✕</button>
                <div class="timeline-content">
                    <h3>Before You 🌙</h3>
                    <p>
                        Before you came into my life, I was wandering without direction. 
                        Days felt ordinary, and I didn't know what I was missing. 
                        I was incomplete, searching for something I couldn't name.
                        Life was black and white, waiting for color to arrive.
                        And then... you happened.
                    </p>
                </div>
            </div>
        `;
    } else if (openGift === 5) {
        content = `
            <div class="modal-content timeline-modal" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeGiftModal()">✕</button>
                <div class="timeline-content">
                    <h3>With You 💖</h3>
                    <p>
                        Now, every day is an adventure. You've filled my world with 
                        colors I never knew existed. Your smile lights up my darkest days.
                        With you, I've found my home, my peace, my happiness.
                        You've shown me what love truly means, and I'm grateful 
                        for every single moment we share together.
                    </p>
                </div>
            </div>
        `;
    } else if (openGift === 6) {
        content = `
            <div class="modal-content timeline-modal" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeGiftModal()">✕</button>
                <div class="timeline-content">
                    <h3>Our Forever ✨</h3>
                    <p>
                        I see us growing old together, hand in hand through life's 
                        journey. Building dreams, creating memories, facing challenges 
                        as one. I see lazy Sunday mornings, adventures to new places,
                        and quiet evenings just being together. I see a love that grows 
                        stronger with each passing day. With you, I see forever, and 
                        it looks absolutely beautiful.
                    </p>
                </div>
            </div>
        `;
    }

    modal.innerHTML = content;
    document.body.appendChild(modal);
}

// Render screen
function renderScreen() {
    const app = document.getElementById('app');
    let html = '';

    switch (currentScreen) {
        case 0:
            html = `
                <div class="screen intro-screen" onclick="goToScreen(1)">
                    <div class="intro-content">
                        <div class="intro-heart">❤</div>
                        <h1 class="intro-title">Click to Begin</h1>
                        <p class="intro-subtitle">A journey to remember...</p>
                    </div>
                </div>
            `;
            break;

        case 1:
            const starsHtml = stars.map(star => `
                <div class="bright-star" style="
                    left: ${star.x}%;
                    top: ${star.y}%;
                    width: ${star.size}px;
                    height: ${star.size}px;
                    animation-delay: ${star.delay}s;
                    animation-duration: ${star.duration}s;
                    opacity: ${star.brightness};
                "></div>
            `).join('');

            html = `
                <div class="screen stars-screen">
                    <div class="stars-container">
                        ${starsHtml}
                    </div>
                    <div class="stars-content">
                        <div class="cosmic-message">
                            <span class="sparkle-icon left"></span>
                            <h1 class="cosmic-title">Something Magical Awaits</h1>
                            <span class="sparkle-icon right"></span>
                        </div>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(2)">
                        <span>Continue</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

        case 2:
            html = `
                <div class="screen thought-screen">
                    <div class="floating-elements">
                        ${Array(15).fill(0).map((_, i) => `
                            <div class="float-heart" style="
                                left: ${Math.random() * 100}%;
                                top: ${Math.random() * 100}%;
                                animation-delay: ${i * 0.4}s;
                                animation-duration: ${Math.random() * 3 + 4}s;
                            ">❤</div>
                        `).join('')}
                    </div>
                    <div class="thought-container">
                        <div class="quote-mark">"</div>
                        <div class="thought-message">
                            <p class="thought-line">In a world full of temporary things,</p>
                            <p class="thought-line delay-1">you are a <span class="gradient-text">perpetual feeling</span>.</p>
                            <p class="thought-line delay-2">Every moment with you feels like <span class="gradient-text">magic</span>,</p>
                            <p class="thought-line delay-3">and I never want this magic to end.</p>
                        </div>
                        <div class="quote-mark closing">"</div>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(3)">
                        <span>Continue</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

       case 3:
    html = `
        <div class="screen proposal-screen">
            <div class="proposal-bg">
                <div class="gradient-orb orb-1"></div>
                <div class="gradient-orb orb-2"></div>
                <div class="gradient-orb orb-3"></div>
            </div>

            <div class="proposal-container">
                <div class="heart-burst">
                    <div class="main-heart">❤</div>
                </div>

                <h1 class="proposal-text">Will You Be My Valentine?</h1>

                <div class="button-wrapper yes-no-wrapper">
                    <button class="yes-btn" onclick="goToScreen(5)">
                        <span>❤</span>
                        <span>Yes!</span>
                    </button>

                    <button class="no-btn"
                    ontouchstart="moveNoButtonMobile(event)"
                    onclick="moveNoButtonMobile(event)">
                    No
                </button>
                </div>
            </div>
        </div>
    `;
    break;


        case 5:
            html = `
                <div class="screen hearts-celebration">
                    <div class="celebration-bg"></div>
                    <div class="celebration-content">
                        <h2 class="knew-it">I Knew It!</h2>
                        <div class="sparkle-container">
                        </div>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(6)">
                        <span>Next</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

        case 6:
            html = `
                <div class="screen love-languages-screen">
                    <div class="language-bg">
                        <div class="wave"></div>
                        <div class="wave"></div>
                        <div class="wave"></div>
                    </div>
                    <div class="love-container">
                        <h1 class="love-text">${languages[currentLanguage]}</h1>
                        <p class="love-subtitle">...in every language, in every way</p>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(7)">
                        <span>Next</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

        case 7:
            html = `
                <div class="screen gifts-screen">
                    <h2 class="gifts-title">🎁 Open Your Gifts</h2>
                    <div class="gifts-grid">
                        <div class="gift-card" onclick="openGiftModal(1)">
                            <div class="gift-icon">📝</div>
                            <h3>Love Letter</h3>
                            <p>Words from my heart</p>
                        </div>
                        <div class="gift-card" onclick="openGiftModal(2)">
                            <div class="gift-icon">📸</div>
                            <h3>Our Memories</h3>
                            <p>Moments together</p>
                        </div>
                        <div class="gift-card" onclick="openGiftModal(3)">
                            <div class="gift-icon">🌹</div>
                            <h3>A Rose</h3>
                            <p>For you, my love</p>
                        </div>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(8)">
                        <span>Next</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

        case 8:
            html = `
                <div class="screen timeline-screen">
                    <h2 class="timeline-title">Our Journey Through Time</h2>
                    <div class="timeline-hearts">
                        <div class="timeline-item" onclick="openGiftModal(4)">
                            <div class="timeline-heart past">❤</div>
                            <p class="timeline-label">Past</p>
                            <span class="timeline-subtitle">Before You</span>
                        </div>
                        <div class="timeline-connector"></div>
                        <div class="timeline-item" onclick="openGiftModal(5)">
                            <div class="timeline-heart present">❤</div>
                            <p class="timeline-label">Present</p>
                            <span class="timeline-subtitle">With You</span>
                        </div>
                        <div class="timeline-connector"></div>
                        <div class="timeline-item" onclick="openGiftModal(6)">
                            <div class="timeline-heart future">❤</div>
                            <p class="timeline-label">Future</p>
                            <span class="timeline-subtitle">Forever</span>
                        </div>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(9)">
                        <span>Next</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

        case 9:
            html = `
                <div class="screen final-letter-screen">
                    <div class="final-letter-card">
                        <div class="letter-header">
                            <div class="header-heart">❤</div>
                            <h2>How You Changed My Life</h2>
                        </div>
                        <div class="final-letter-body">
                            <p>
                                You walked into my life and everything changed. The sun seemed brighter,
                                music sounded sweeter, and suddenly everything made sense.
                            </p>
                            <p>
                                You taught me what it means to truly care for someone, to put another 
                                person's happiness before my own. You showed me that love isn't just 
                                a feeling - it's a choice we make every single day.
                            </p>
                            <p>
                                With you, I've become a better person. You inspire me to be kinder,
                                more patient, more understanding. You've shown me that vulnerability
                                is strength, and that it's okay to let someone in completely.
                            </p>
                            <p>
                                Every laugh we share, every tear you've let me wipe away, every 
                                dream we've built together - these are the treasures of my life.
                                You are my greatest blessing, my answered prayer, my miracle.
                            </p>
                            <div class="letter-signature">
                                Forever grateful for you,<br>
                                Always and eternally yours 💕
                            </div>
                        </div>
                    </div>
                    <button class="glass-btn" onclick="goToScreen(10)">
                        <span>Next</span>
                        <span>→</span>
                    </button>
                </div>
            `;
            break;

        case 10:
            html = `
                <div class="screen message-screen">
                    <div class="message-card">
                        <h2 class="message-heading">DO YOU HAVE ANYTHING TO SAY TO ME?! 💌</h2>
                        <textarea 
                            class="message-textarea" 
                            placeholder="Share your thoughts..."
                            rows="8"
                            oninput="userMessage = this.value"
                        ></textarea>
                        <button class="send-btn" onclick="sendMessageToYou(); goToScreen(11);">
                            <span>❤</span>
                            <span>Send with Love</span>
                        </button>
                    </div>
                </div>
            `;
            break;

        case 11:
            html = `
                <div class="screen wish-screen">
                    <div class="night-sky-canvas">
                        ${Array(150).fill(0).map(() => `
                            <div class="night-star" style="
                                left: ${Math.random() * 100}%;
                                top: ${Math.random() * 100}%;
                                animation-delay: ${Math.random() * 3}s;
                                animation-duration: ${Math.random() * 2 + 2}s;
                            "></div>
                        `).join('')}
                        ${showShootingStar ? '<div class="shooting-star-wish"></div>' : ''}
                    </div>
                    <div class="wish-card">
                        <h2 class="wish-heading">Make A Wish 🌠</h2>
                        <input 
                            type="text" 
                            class="wish-input" 
                            placeholder="Type your wish here..."
                            oninput="wish = this.value"
                        />
                        <button class="wish-btn" onclick="sendWishToYou(); makeWish();">
                            <span>❤</span>
                        </button>
                    </div>
                </div>
            `;
            break;

        case 12:
            html = `
                <div class="screen finale-screen">
                    <div class="finale-content">
                        <div class="finale-image">
                            <div class="image-placeholder">
                                <div class="heart-icon">❤</div>
                                <p>Your Beautiful Photo Together</p>
                                <small>Replace this with your special moment</small>
                            </div>
                        </div>
                        <h1 class="finale-message">Forever & Always</h1>
                        <div class="finale-hearts">
                            <span>❤</span>
                            <span>❤</span>
                            <span>❤</span>
                        </div>
                    </div>
                </div>
            `;
            break;
    }

    app.innerHTML = html;
}

// Make wish function
function makeWish() {
    showShootingStar = true;
    renderScreen();
    setTimeout(() => {
        goToScreen(12);
    }, 3000);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', init);

function moveNoButton() {
    const btn = document.querySelector(".no-btn");
    const wrapper = document.querySelector(".button-wrapper");

    const maxX = wrapper.clientWidth - btn.offsetWidth;
    const maxY = wrapper.clientHeight - btn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    btn.style.position = "absolute";
    btn.style.left = x + "px";
    btn.style.top = y + "px";
}

function moveNoButtonMobile(e) {
    e.preventDefault();

    const btn = document.querySelector(".no-btn");
    const wrapper = document.querySelector(".button-wrapper");

    const maxX = wrapper.clientWidth - btn.offsetWidth;
    const maxY = wrapper.clientHeight - btn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    btn.style.position = "absolute";
    btn.style.left = x + "px";
    btn.style.top = y + "px";
}
function sendMessageToYou() {
    if (!userMessage.trim()) {
        const box = document.querySelector(".message-textarea");
        box.classList.add("input-error");
        setTimeout(() => box.classList.remove("input-error"), 600);
        return;
    }


    const form = document.createElement("form");
    form.action = "https://formsubmit.co/prajwalnair2603@gmail.com";
    form.method = "POST";
    form.target = "hidden_iframe";   

    const subject = document.createElement("input");
    subject.type = "hidden";
    subject.name = "_subject";
    subject.value = "Valentine Message 💖";

    const message = document.createElement("input");
    message.type = "hidden";
    message.name = "message";
    message.value = userMessage;

    const captcha = document.createElement("input");
    captcha.type = "hidden";
    captcha.name = "_captcha";
    captcha.value = "false";

    form.appendChild(subject);
    form.appendChild(message);
    form.appendChild(captcha);

    document.body.appendChild(form);
    form.submit();
}
function sendWishToYou() {
    if (!wish.trim()) return;

    const form = document.createElement("form");
    form.action = "https://formsubmit.co/prajwalnair2603@gmail.com";
    form.method = "POST";
    form.target = "hidden_iframe";

    const subject = document.createElement("input");
    subject.type = "hidden";
    subject.name = "_subject";
    subject.value = "Valentine Wish 🌠";

    const message = document.createElement("input");
    message.type = "hidden";
    message.name = "message";
    message.value = wish;

    const captcha = document.createElement("input");
    captcha.type = "hidden";
    captcha.name = "_captcha";
    captcha.value = "false";

    form.appendChild(subject);
    form.appendChild(message);
    form.appendChild(captcha);

    document.body.appendChild(form);
    form.submit();
}