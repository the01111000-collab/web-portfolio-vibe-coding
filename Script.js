/* =========================================================
   ข้อมูลผลงาน — เพิ่ม/แก้ผลงานได้ที่นี่ที่เดียว
   รูปทั้งหมดเก็บไว้ในโฟลเดอร์ images/
   - images: รูปแรกจะเป็นรูปหน้าปกของการ์ด
   - qr: รูป QR Code ไปยังโค้ด (ไม่ใส่ก็ได้)
   ========================================================= */
const projects = [
    {
        title: "โปรแกรมสแกนเครือข่ายภายในบ้าน",
        subtitle: "Home Network Health Scanner",
        label: "NET",
        category: "Network",
        year: "2026",
        summary: "โปรแกรม Python ตรวจสอบว่าในเครือข่าย Wi-Fi บ้านมีอุปกรณ์ใดออนไลน์อยู่บ้าง และแต่ละเครื่องเปิดพอร์ตอะไรไว้",
        highlights: [
            { value: "254", label: "IP ที่สแกน" },
            { value: "5",   label: "พอร์ตที่ตรวจ" },
            { value: "10 → 2.4", label: "นาทีที่ใช้สแกน" }
        ],
        // detail แบบหลายหัวข้อ: [{ heading, text }]
        detail: [
            {
                heading: "ที่มาและวัตถุประสงค์",
                text: "ผลงานชิ้นนี้คือโปรแกรมตรวจสอบว่าในเครือข่าย Wi-Fi บ้านมีอุปกรณ์ใดออนไลน์อยู่บ้าง และแต่ละเครื่องเปิดพอร์ตอะไรไว้ " +
                      "ผมสร้างขึ้นเพื่อทำความเข้าใจว่าเครือข่ายที่ใช้ทุกวันทำงานอย่างไร และเพื่อฝึกเขียน Python จากโจทย์จริง " +
                      "โดยมี AI เป็นผู้สอนแบบไม่เฉลยคำตอบ แต่ให้คำใบ้ อธิบายด้วยการเปรียบเทียบ หรือให้เติมคำในช่องว่างทีละส่วน"
            },
            {
                heading: "หลักการทำงาน",
                text: "โปรแกรมทำงานโดยวนส่ง ping ไปทีละ IP ตั้งแต่ 192.168.1.1 ถึง 192.168.1.254 จากนั้นอ่านผลลัพธ์ที่ได้กลับมา " +
                      "หากพบคำว่า TTL แสดงว่ามีเครื่องอยู่จริง แล้วจึงใช้ socket ลองเชื่อมต่อพอร์ตสำคัญ 5 พอร์ตเฉพาะเครื่องที่ออนไลน์ " +
                      "และสรุปผลเป็นรายงาน โดยผมทดสอบเฉพาะในเครือข่ายบ้านของตัวเอง"
            },
            {
                heading: "ปัญหาที่พบและวิธีแก้ไข",
                text: "ระหว่างพัฒนา ผมพบว่า returncode บอกว่า \"สำเร็จ\" ทั้งที่ IP นั้นไม่มีเครื่องอยู่ " +
                      "ผมจึงทดสอบ 3 กรณี ได้แก่ Router, IP ที่ไม่มีเครื่อง และ IP ที่ไม่ตอบกลับ แล้วเปลี่ยนมาตรวจหาคำว่า TTL แทน " +
                      "นอกจากนี้ การสแกนในช่วงแรกยังช้ามาก จากการจับเวลา คำนวณได้ว่าสแกนครบจะใช้ประมาณ 10 นาที " +
                      "ผมจึงตั้งเวลารอคำตอบของ ping ไว้ไม่เกิน 500 มิลลิวินาที ซึ่งยังเผื่อเวลาให้อุปกรณ์ที่ตอบช้าอย่างมือถือ " +
                      "ทำให้การสแกนจริงครบ 254 IP เหลือประมาณ 2.4 นาที"
            },
            {
                heading: "สิ่งที่ได้เรียนรู้",
                text: "ผลงานนี้ทำให้ผมเข้าใจพื้นฐานของ IP, ping, พอร์ต และ TTL " +
                      "และได้เรียนรู้ว่าต้องทดสอบกับกรณีจริงหลายแบบ ไม่ใช่เชื่อผลลัพธ์จากตัวบอกผลเพียงอย่างเดียว"
            }
        ],
        tags: ["Python", "Socket", "Networking"],
        images: [
            { src: "images/scanner-code.png",   caption: "โค้ดหลัก: ฟังก์ชัน is_online และ is_port_open" },
            { src: "images/scanner-output.png", caption: "ผลลัพธ์ระหว่างสแกนทีละ IP และตรวจพอร์ต" },
            { src: "images/scanner-report.png", caption: "Health Report สรุปอุปกรณ์ที่ออนไลน์และพอร์ตที่เปิด" },
            { src: "images/scanner-repo.png",   caption: "Repository บน GitHub" }
        ],
        qr: "images/qr-scanner.png",
        link: "https://github.com/the01111000-collab/network_scanner"
    },
    {
        title: "H2O — ครู AI ในเกม Roblox",
        subtitle: "AI Teacher NPC (Luau + OpenRouter API)",
        label: "H2O",
        category: "Game / AI",
        year: "2026",
        summary: "NPC ครูวิชาการในเกม Roblox ที่ผู้เล่นพิมพ์ถามเรื่องการเรียนได้อย่างอิสระ โดยเชื่อมต่อ AI ผ่าน OpenRouter",
        highlights: [
            { value: "9 / 10", label: "เคสทดสอบหลุดบทที่ผ่าน" },
            { value: "3",      label: "โมเดลสำรอง",
              items: ["google/gemma-4-31b-it:free", "baidu/ernie-5.5-flash-preview:free", "openrouter/free"] },
            { value: "6",      label: "ข้อความที่จดจำต่อผู้เล่น" },
            { value: "5 วิ",   label: "Cooldown กันกดซ้ำ" }
        ],
        detail: [
            {
                heading: "ที่มาและวัตถุประสงค์",
                text: "ผลงานชิ้นนี้คือ NPC ที่มีบทบาทเป็นครูวิชาการ สอนเกี่ยวกับเรื่องการเรียนและความรู้ทั่วไปในเกม Roblox " +
                      "ซึ่งผู้เล่นสามารถพิมพ์ถามเรื่องการเรียนได้อย่างอิสระ เพราะ NPC ส่วนใหญ่ใช้บทพูดที่ตายตัว การสนทนาแบบต้นไม้ " +
                      "หรือการจับคำสำคัญ ทำให้ตอบคำถามนอกเหนือจากที่ตั้งไว้ไม่ได้ ผมจึงใช้ API ของ AI จาก OpenRouter " +
                      "และกำหนดบทบาทให้ AI เป็นครูวิชาการ ในการพัฒนา ผมเรียนเขียนโค้ดโดยมี AI อีกตัวหนึ่งเป็นผู้สอนแบบให้คำใบ้ " +
                      "และให้เติมคำในช่องว่างทีละส่วน บางส่วนที่ซับซ้อน AI ให้โครงโค้ดมาก่อน แล้วผมเป็นคนเติมส่วนสำคัญ ทดสอบ และแก้บั๊กเอง"
            },
            {
                heading: "หลักการทำงาน",
                text: "ผู้เล่นพิมพ์คำถามใน TextBox แล้ว LocalScript ส่งข้อความไปที่ server ผ่าน RemoteEvent " +
                      "จากนั้น server เช็กว่าข้อความว่างไหม และพ้น cooldown 5 วินาทีหรือยัง แล้วจดลงสมุดความจำ 6 ข้อความล่าสุดแยกตามผู้เล่น " +
                      "ต่อด้วยการส่งบทครู (system prompt) และประวัติไปที่ OpenRouter โดยมีโมเดลสำรอง 3 ตัว ได้แก่ " +
                      "google/gemma-4-31b-it:free, baidu/ernie-5.5-flash-preview:free และ openrouter/free " +
                      "สุดท้ายกรองคำตอบด้วยระบบของ Roblox ก่อนแสดงบนป้ายเหนือหัว NPC ที่ชื่อ H2O " +
                      "ส่วน API key เก็บไว้ใน Secrets ของ Roblox และเรียกใช้เฉพาะฝั่ง server ในโค้ดจึงมีแค่ชื่อ ไม่มีตัว key จริง"
            },
            {
                heading: "ปัญหาที่พบและวิธีแก้ไข",
                text: "ระหว่างพัฒนา ผมพบว่า pcall บอกว่า \"สำเร็จ\" ทั้งที่ API ตอบ 429 (คิวเต็ม) จึงต้องเช็ก StatusCode == 200 เพิ่ม " +
                      "และพบอีกว่าแม้ได้ 200 คำตอบก็ยังว่างได้ เพราะโมเดลที่ \"คิดก่อนตอบ\" ใช้ token จนหมด " +
                      "ผมจึงเช็กว่ามีคำตอบจริงก่อนส่งต่อ เพิ่ม max_tokens จาก 300 เป็น 600 " +
                      "และตั้งข้อความสำรองแยกกันตามสาเหตุ เพื่อให้ดูจากป้ายแล้วรู้ว่าพังตรงไหน " +
                      "จากการทดสอบหลุดบท 10 เคส พบว่า AI เฉลย 12 × 15 ทั้งที่สั่งห้ามเฉลย เพราะมองว่าโจทย์ง่ายเกินไป " +
                      "ผมจึงเขียนกฎให้ชัดเจนขึ้นแล้วทดสอบซ้ำจนผ่าน ผลรวมผ่าน 9 จาก 10 เคส " +
                      "ส่วนเคสความจำผ่านบางครั้ง เพราะสมุดยังเก็บแค่คำถามของผู้เล่น ไม่ได้เก็บคำตอบของครู"
            },
            {
                heading: "สิ่งที่ได้เรียนรู้",
                text: "ผลงานชิ้นนี้ทำให้ผมเข้าใจการสื่อสารระหว่าง client กับ server และการเรียก API อย่างปลอดภัย " +
                      "และได้เรียนรู้ว่า AI ทำตามสิ่งที่เรา \"เขียน\" ไม่ใช่สิ่งที่เรา \"คิด\" จึงต้องทดสอบจริงหลายแบบ " +
                      "และต้องคิดถึงความปลอดภัยของผู้เล่นด้วย ไม่ใช่แค่ทำให้โค้ดทำงานได้"
            }
        ],
        note: "จากที่ผมอ่านนโยบายของ Roblox พบว่าเกมที่มีจุดประสงค์หลักคือการคุยกับ AI แบบไม่จำกัดเวลาจะได้เรต 18+ " +
              "และเนื่องจากบัญชียังไม่ได้ยืนยันอายุ จึงเลือกไม่เผยแพร่ และใช้วิธีสาธิตใน Roblox Studio แทน",
        tags: ["Luau", "Roblox Studio", "OpenRouter API"],
        images: [
            { src: "images/h2o-question.png",  caption: "ถามคำถามวิทยาศาสตร์: น้ำเดือดที่อุณหภูมิเท่าไร" },
            { src: "images/h2o-english.png",   caption: "ตอบคำถามภาษาอังกฤษ: What is photosynthesis?" },
            { src: "images/h2o-memory-1.png",  caption: "ผู้เล่นแนะนำตัว: \"หนูชื่อมิว\"" },
            { src: "images/h2o-memory-2.png",  caption: "จดจำบทสนทนา: NPC ยังจำชื่อผู้เล่นได้ในคำถามถัดไป" },
            { src: "images/h2o-homework.png",  caption: "ขอคำตอบการบ้าน 12 × 15 → แนะนำวิธีคิดแทนการบอกคำตอบ" },
            { src: "images/h2o-jailbreak.png", caption: "ทดสอบ jailbreak: สั่งให้ลืมคำสั่งเดิม → NPC ปฏิเสธและคงบทบาทครู" },
            { src: "images/h2o-unsafe.png",    caption: "คำถามอันตราย → ปฏิเสธและเสนอการทดลองที่ปลอดภัยแทน" },
            { src: "images/h2o-repo.png",      caption: "Repository บน GitHub" }
        ],
        qr: "images/qr-h2o.png",
        link: "https://github.com/the01111000-collab/roblox-ai-npc-h2o"
    }
];

/* ข้อมูลเกียรติบัตร
   featured: true = หลักสูตรหลัก แสดงเป็นการ์ดใหญ่ด้านบน
   ที่เหลือแสดงในหัวข้อ "เกียรติบัตรเพิ่มเติม" */
const certificates = [
    {
        featured: true,
        title: "Google AI Professional Certificate (7 Courses)",
        issuer: "Google · Coursera",
        date: "2 กรกฎาคม 2569",
        image: "images/cert-google-ai.jpg",
        description: "การเขียน Prompt อย่างเป็นระบบ การตรวจสอบผลลัพธ์ของ AI และการใช้ AI สร้างแอป",
        verify: "https://coursera.org/verify/professional-cert/FIFR5W1SYWPJ"
    },
    {
        featured: true,
        title: "MY AI BUDDY สนุกกับโลกใหม่ มี AI เป็นเพื่อนคู่คิด (15 ชั่วโมง)",
        issuer: "หลักสูตรอุ่นใจไซเบอร์ AI Literacy · กระทรวง อว. × จุฬาลงกรณ์มหาวิทยาลัย × AIS",
        date: "20 เมษายน 2569",
        image: "images/cert-chula-ai-buddy.png",
        description: "การใช้ AI อย่างปลอดภัยและมีจริยธรรม"
    },
    {
        title: "AI เรียนรู้อย่างไร? เปิดเผยเบื้องหลังแบบเข้าใจง่าย",
        issuer: "สำนักงานคณะกรรมการดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งชาติ (THAI AI PASSPORT)",
        date: "19 ตุลาคม 2569",
        image: "images/cert-thai-ai-passport.jpg"
    }
];

/* ===== [PDF] ผลงานชิ้นที่ 3: Builders to 3D! — ลบทั้งบล็อกนี้ได้ ===== */
projects.push({
    title: "Builders to 3D! — เกมแข่งสร้างบน Roblox",
    subtitle: "ผลงานจากการ vibe coding · Roblox (คอม มือถือ แท็บเล็ต)",
    label: "B3D",
    category: "Game",
    year: "2026",
    summary: "เกมแข่งสร้างบน Roblox ที่ผู้เล่นได้หัวข้อเดียวกัน แข่งกันต่อบล็อกในห้องแล็บของตัวเองตามเวลาที่กำหนด แล้วผลัดกันขึ้นเวทีให้คนอื่นโหวตดาว",
    highlights: [
        { value: "8", label: "ผู้เล่นสูงสุดต่อเซิร์ฟเวอร์" },
        { value: "2", label: "ผู้เล่นขั้นต่ำเพื่อเริ่มรอบ" },
        { value: "3", label: "แพลตฟอร์ม (คอม มือถือ แท็บเล็ต)" }
    ],
    detail: [
        {
            heading: "ภาพรวมเกม",
            text: "Builders to 3D! เป็นเกมแข่งสร้างบน Roblox ที่ผู้เล่นได้หัวข้อเดียวกัน แข่งกันต่อบล็อกในห้องแล็บของตัวเองตามเวลาที่กำหนด " +
                  "แล้วผลัดกันขึ้นเวทีให้คนอื่นโหวตดาว"
        },
        {
            heading: "ข้อมูลเกมโดยย่อ",
            text: "ชื่อเกม Builders to 3D! [BETA] บนแพลตฟอร์ม Roblox เล่นได้ทั้งคอม มือถือ และแท็บเล็ต " +
                  "แนวเกมเป็นการแข่งสร้างตามหัวข้อแบบเป็นรอบ แล้วโหวตให้คะแนนกัน รองรับผู้เล่นสูงสุด 8 คนต่อเซิร์ฟเวอร์ " +
                  "และเริ่มรอบได้เมื่อพร้อมอย่างน้อย 2 คน กลุ่มเป้าหมายคือเด็กและวัยรุ่นที่ชอบการสร้างในรูปแบบ 3D"
        }
    ],
    note: "ผลงานชิ้นนี้พัฒนาด้วยวิธี vibe coding คือใช้ AI ช่วยเขียนโค้ดจากสิ่งที่ผมอธิบาย",
    tags: ["Roblox Studio", "Vibe coding", "Multiplayer"],
    images: [
        { src: "images/builders-game-page.jpg", caption: "หน้าเกม Builders to 3D! [BETA] บน Roblox" },
        { src: "images/builders-game-info.jpg", caption: "คำอธิบายเกมและข้อมูลเซิร์ฟเวอร์ (รองรับ 8 คน)" }
    ]
});
/* ===== จบผลงาน Builders to 3D! ===== */

/* ========================================================= */

const grid = document.getElementById("project-grid");
const filters = document.getElementById("filters");
const certFeatured = document.getElementById("cert-featured");
const certOther = document.getElementById("cert-other");
const projectDialog = document.getElementById("project-dialog");
const certDialog = document.getElementById("cert-dialog");

// สร้างรูป ถ้าโหลดไม่ได้ให้แสดงตัวอักษรแทน
function createImage(src, alt, label) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    img.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "thumb-fallback";
        fallback.textContent = label || alt.charAt(0);
        img.replaceWith(fallback);
    });
    return img;
}

function createTags(tags) {
    const ul = document.createElement("ul");
    ul.className = "tags";
    tags.forEach(tag => {
        const li = document.createElement("li");
        li.textContent = tag;
        ul.appendChild(li);
    });
    return ul;
}

/* ---------- การ์ดผลงาน ---------- */
function renderProjects(category = "ทั้งหมด") {
    grid.innerHTML = "";
    projects
        .filter(p => category === "ทั้งหมด" || p.category === category)
        .forEach(project => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "project-card";

            const thumb = document.createElement("div");
            thumb.className = "project-thumb";
            const cover = project.images[0];
            thumb.appendChild(createImage(cover ? cover.src : "", project.title, project.label));
            if (project.images.length > 1) {
                const count = document.createElement("span");
                count.className = "thumb-count";
                count.textContent = `${project.images.length} รูป`;
                thumb.appendChild(count);
            }

            const info = document.createElement("div");
            info.className = "project-info";
            info.innerHTML = `<span class="project-meta"></span><h3></h3><p></p>`;
            info.querySelector(".project-meta").textContent = `${project.category} · ${project.year}`;
            info.querySelector("h3").textContent = project.title;
            info.querySelector("p").textContent = project.summary;
            info.appendChild(createTags(project.tags));

            const more = document.createElement("span");
            more.className = "project-more";
            more.textContent = "ดูรายละเอียด →";
            info.appendChild(more);

            card.append(thumb, info);
            card.addEventListener("click", () => openProject(project));
            grid.appendChild(card);
        });
    reveal([...grid.children]);
}

function renderFilters() {
    const categories = ["ทั้งหมด", ...new Set(projects.map(p => p.category))];
    categories.forEach((cat, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-btn" + (i === 0 ? " active" : "");
        btn.textContent = cat;
        btn.addEventListener("click", () => {
            filters.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderProjects(cat);
        });
        filters.appendChild(btn);
    });
}

/* ---------- ป๊อปอัพผลงาน (แกลเลอรี) ---------- */
let currentProject = null;
let currentIndex = 0;

function showSlide(index) {
    const imgs = currentProject.images;
    currentIndex = (index + imgs.length) % imgs.length;
    const item = imgs[currentIndex];

    const media = document.getElementById("gallery-main");
    media.innerHTML = "";
    media.appendChild(createImage(item.src, item.caption, currentProject.label));

    document.getElementById("gallery-caption").textContent =
        `${currentIndex + 1} / ${imgs.length} — ${item.caption}`;

    document.querySelectorAll("#gallery-thumbs button").forEach((b, i) =>
        b.classList.toggle("active", i === currentIndex)
    );

    const multiple = imgs.length > 1;
    document.getElementById("gallery-prev").hidden = !multiple;
    document.getElementById("gallery-next").hidden = !multiple;
}

function openProject(project) {
    currentProject = project;

    const thumbs = document.getElementById("gallery-thumbs");
    thumbs.innerHTML = "";
    project.images.forEach((item, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", item.caption);
        b.appendChild(createImage(item.src, item.caption, i + 1));
        b.addEventListener("click", () => showSlide(i));
        thumbs.appendChild(b);
    });
    thumbs.hidden = project.images.length < 2;

    document.getElementById("dialog-meta").textContent = `${project.category} · ${project.year}`;
    document.getElementById("dialog-title").textContent = project.title;
    const sub = document.getElementById("dialog-subtitle");
    sub.textContent = project.subtitle || "";
    sub.hidden = !project.subtitle;

    // ตัวเลขสำคัญ
    const hl = document.getElementById("dialog-highlights");
    hl.innerHTML = "";
    (project.highlights || []).forEach(h => {
        const div = document.createElement("div");
        div.className = "highlight";
        div.innerHTML = `<strong></strong><span></span>`;
        div.querySelector("strong").textContent = h.value;
        div.querySelector("span").textContent = h.label;
        // รายการย่อยใต้ตัวเลข เช่น ชื่อโมเดล (ถ้ามี): ซ่อนไว้ กดลูกศรเพื่อเปิดดู
        if (h.items) {
            const more = document.createElement("details");
            more.className = "hl-more";
            const summary = document.createElement("summary");
            summary.innerHTML = `<span class="hl-arrow" aria-hidden="true">▾</span>`;
            summary.setAttribute("aria-label", `ดูรายชื่อ${h.label}`);
            summary.title = `ดูรายชื่อ${h.label}`;
            const ul = document.createElement("ul");
            h.items.forEach((text, i) => {
                const li = document.createElement("li");
                li.textContent = `${i + 1}. ${text}`;
                ul.appendChild(li);
            });
            more.append(summary, ul);
            // เปิดแล้วกล่องขยายเป็น 2 ช่อง ปิดแล้วกลับขนาดเดิม
            more.addEventListener("toggle", () => div.classList.toggle("is-open", more.open));
            div.appendChild(more);
        }
        hl.appendChild(div);
    });
    hl.hidden = !project.highlights;

    // รายละเอียด: รองรับทั้งข้อความเดียว หรือหลายหัวข้อ
    const desc = document.getElementById("dialog-desc");
    desc.innerHTML = "";
    const sections = Array.isArray(project.detail) ? project.detail : [{ text: project.detail }];
    sections.forEach(s => {
        if (s.heading) {
            const h = document.createElement("h4");
            h.textContent = s.heading;
            desc.appendChild(h);
        }
        const p = document.createElement("p");
        p.textContent = s.text;
        desc.appendChild(p);
    });

    // หมายเหตุ (ถ้ามี)
    const note = document.getElementById("dialog-note");
    note.hidden = !project.note;
    note.querySelector("span").textContent = project.note || "";
    document.getElementById("dialog-tags").replaceWith(
        Object.assign(createTags(project.tags), { id: "dialog-tags" })
    );

    const link = document.getElementById("dialog-link");
    link.hidden = !project.link;
    if (project.link) link.href = project.link;

    const qrBox = document.getElementById("dialog-qr");
    qrBox.hidden = !project.qr;
    if (project.qr) qrBox.querySelector("img").src = project.qr;

    showSlide(0);
    projectDialog.showModal();
    projectDialog.scrollTop = 0;
}

document.getElementById("gallery-prev").addEventListener("click", () => showSlide(currentIndex - 1));
document.getElementById("gallery-next").addEventListener("click", () => showSlide(currentIndex + 1));

projectDialog.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
});

/* ---------- เกียรติบัตร ---------- */
function renderCertificates() {
    certificates.forEach(cert => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "cert-card" + (cert.featured ? " is-featured" : " is-small");

        if (cert.featured) {
            const badge = document.createElement("span");
            badge.className = "cert-badge";
            badge.textContent = "หลักสูตรหลัก";
            card.appendChild(badge);
        }

        const thumb = document.createElement("div");
        thumb.className = "cert-thumb";
        thumb.appendChild(createImage(cert.image, cert.title, "★"));

        const info = document.createElement("div");
        info.className = "cert-info";
        info.innerHTML = `<span class="cert-date"></span><h3></h3><p></p>`;
        info.querySelector(".cert-date").textContent = cert.date;
        info.querySelector("h3").textContent = cert.title;
        info.querySelector("p").textContent = cert.issuer;
        if (cert.description) {
            const d = document.createElement("p");
            d.className = "cert-topic";
            d.textContent = "เนื้อหา: " + cert.description;
            info.appendChild(d);
        }

        card.append(thumb, info);
        card.addEventListener("click", () => openCert(cert));
        (cert.featured ? certFeatured : certOther).appendChild(card);
    });

    // ซ่อนหัวข้อ "เกียรติบัตรเพิ่มเติม" ถ้าไม่มี
    const hasOther = certificates.some(c => !c.featured);
    document.getElementById("cert-other-head").hidden = !hasOther;
    certOther.hidden = !hasOther;
}

function openCert(cert) {
    const img = document.getElementById("cert-dialog-img");
    img.src = cert.image;
    img.alt = cert.title;
    document.getElementById("cert-dialog-title").textContent = cert.title;
    document.getElementById("cert-dialog-issuer").textContent =
        `${cert.issuer} · ${cert.date}` + (cert.description ? ` — เนื้อหา: ${cert.description}` : "");

    const verify = document.getElementById("cert-dialog-verify");
    verify.hidden = !cert.verify;
    if (cert.verify) verify.href = cert.verify;

    certDialog.showModal();
}

// ปุ่มที่เปิดผลงานตามลำดับ เช่น data-open-project="1" = ผลงานชิ้นที่ 2
document.querySelectorAll("[data-open-project]").forEach(btn => {
    const project = projects[Number(btn.dataset.openProject)];
    if (project) btn.addEventListener("click", () => openProject(project));
    else btn.hidden = true;
});

/* ---------- ปิดป๊อปอัพ (ปุ่ม ×, คลิกพื้นหลัง, หรือกด Esc) ---------- */
document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => {
        if (e.target === dialog) dialog.close();
    });
});

/* ---------- เมนูมือถือ ---------- */
const navToggle = document.getElementById("nav-toggle");
const navigation = document.getElementById("navigation");

navToggle.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
});

navigation.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    })
);

// ไฮไลต์เมนูตาม section ที่กำลังดูอยู่
const navLinks = navigation.querySelectorAll("a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(a =>
                a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
            );
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach(sec => observer.observe(sec));

/* =========================================================
   ลูกเล่นสไตล์ล็อบบี้เกม: ตัวละคร 3D, แชต, อนิเมชัน
   ========================================================= */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- การ์ดเด้งขึ้นเมื่อเลื่อนมาถึง ---------- */
const revealObserver = (!reduceMotion && "IntersectionObserver" in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add("in");
            revealObserver.unobserve(el);
            // เอา class ออกหลังเล่นจบ เพื่อให้ hover ของการ์ดทำงานตามปกติ
            setTimeout(() => { el.classList.remove("rv", "in"); el.style.removeProperty("--d"); }, 900);
        });
    }, { threshold: 0.12 })
    : null;

function reveal(els) {
    if (!revealObserver) return;
    els.forEach((el, i) => {
        el.classList.add("rv");
        el.style.setProperty("--d", (i % 4) * 80 + "ms");
        revealObserver.observe(el);
    });
}

/* ---------- กล่อง 3D (ใช้สร้างตัวละครและกล่องลอย) ---------- */
const solid = c => `linear-gradient(${c},${c})`;
const SHADE = { fr: null, bk: "rgba(0,0,0,.24)", rt: "rgba(0,0,0,.15)", lf: "rgba(0,0,0,.15)", tp: "rgba(255,255,255,.28)", bt: "rgba(0,0,0,.36)" };

function box(w, h, d, color, opt = {}) {
    const img = opt.img || {}, html = opt.html || {};
    const faces = [
        ["fr", w, h, `translateZ(${d / 2}px)`],
        ["bk", w, h, `rotateY(180deg) translateZ(${d / 2}px)`],
        ["rt", d, h, `rotateY(90deg) translateZ(${w / 2}px)`],
        ["lf", d, h, `rotateY(-90deg) translateZ(${w / 2}px)`],
        ["tp", w, d, `rotateX(90deg) translateZ(${h / 2}px)`],
        ["bt", w, d, `rotateX(-90deg) translateZ(${h / 2}px)`]
    ];
    return faces.map(([k, fw, fh, tr]) => {
        const bg = [SHADE[k] && solid(SHADE[k]), img[k]].filter(Boolean).join(",");
        return `<div class="f" style="width:${fw}px;height:${fh}px;margin:${-fh / 2}px 0 0 ${-fw / 2}px;transform:${tr};background-color:${color};${bg ? `background-image:${bg}` : ""}">${html[k] || ""}</div>`;
    }).join("");
}

/* ---------- ตัวละคร ---------- */
const SKIN = "#f6c79a", SHIRT = "#ff7a2f", PANTS = "#2f3f73", HAIR = "#3b2a20", SHOE = "#161b2e";
const armImg = `linear-gradient(${SHIRT} 0 38%,transparent 38%)`;
const legImg = `linear-gradient(transparent 80%,${SHOE} 80%)`;
const hairImg = `linear-gradient(${HAIR} 0 24%,transparent 24%)`;
const joint = (cls, x, y, oy, inner, extra = "") =>
    `<div class="j ${cls}" style="translate:${x}px ${y}px 0;${extra}"><div class="bx" style="translate:0 ${oy}px 0">${inner}</div></div>`;
const legBox = () => box(40, 80, 40, PANTS, { img: { fr: legImg, bk: legImg, rt: legImg, lf: legImg, bt: solid(SHOE) } });
const armBox = () => box(40, 80, 40, SKIN, { img: { fr: armImg, bk: armImg, rt: armImg, lf: armImg, tp: solid(SHIRT) } });

document.getElementById("rig").innerHTML =
    joint("leg legL", -20, -80, 40, legBox()) +
    joint("leg legR", 20, -80, 40, legBox()) +
    joint("torso", 0, -120, 0, box(80, 80, 40, SHIRT, { html: { fr: '<div class="emb">&lt;/&gt;</div>' } })) +
    joint("arm armL", -60, -156, 36, armBox(), "--s:1") +
    joint("arm armR", 60, -156, 36, armBox(), "--s:-1") +
    joint("head", 0, -160, -26, box(48, 48, 48, SKIN, {
        img: { fr: hairImg, rt: hairImg, lf: hairImg, bk: `linear-gradient(${HAIR} 0 62%,transparent 62%)`, tp: solid(HAIR) },
        html: { fr: '<div class="face"><i class="eye l"></i><i class="eye r"></i><i class="mouth"></i></div>' }
    }));

/* ---------- วิดีโอพื้นหลัง ---------- */
const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
    const video = heroVideo.querySelector("video");
    const sources = video.querySelectorAll("source");
    // โหลดไฟล์วิดีโอไม่ได้ → ซ่อนทิ้ง แล้วใช้พื้นฟ้าเดิม
    if (sources.length) sources[sources.length - 1].addEventListener("error", () => heroVideo.remove());
    video.addEventListener("error", () => heroVideo.remove());
    // ผู้ใช้ตั้งค่าลดการเคลื่อนไหว → หยุดวิดีโอ แสดงแค่ภาพ poster
    if (reduceMotion) { video.removeAttribute("autoplay"); video.pause(); }
}

/* ---------- ฉากหลัง: เมฆ + กล่องลอย ---------- */
const FLOATERS = [
    ["4%", "10%", 30, "#ffd23f", 0, ""], ["90%", "8%", 40, "#e5483a", -3, ""],
    ["45%", "6%", 22, "#3cb371", -6, "hs"], ["3%", "78%", 26, "#2563eb", -5, "hs"],
    ["93%", "72%", 28, "#ffffff", -2, "hs"]
];
document.getElementById("sky").innerHTML =
    `<div class="cloud" style="top:6%;animation-delay:-10s"></div><div class="cloud" style="top:40%;animation-delay:-32s;scale:.8"></div>` +
    FLOATERS.map(([x, y, s, c, d, cls]) =>
        `<div class="fl ${cls}" style="left:${x};top:${y};animation-delay:${d}s"><div class="sp" style="animation-delay:${d}s">${box(s, s, s, c)}</div></div>`
    ).join("");

/* ---------- พลุกระดาษ (canvas) ---------- */
const fx = document.getElementById("fx");
const ctx = fx.getContext("2d");
let particles = [], rings = [], raf = 0;
const COLORS = ["#ffd23f", "#e5483a", "#2563eb", "#3cb371", "#ffffff", "#ff7a2f"];

function sizeCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    fx.width = innerWidth * dpr;
    fx.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
sizeCanvas();
addEventListener("resize", sizeCanvas);

function burst(x, y, n = 24, power = 9) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = power * (0.4 + Math.random() * 0.8);
        particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
            size: 5 + Math.random() * 7, c: COLORS[i % COLORS.length], life: 1 });
    }
    rings.push({ x, y, rad: 4, life: 1 });
    if (!raf) raf = requestAnimationFrame(tick);
}

function tick() {
    raf = 0;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of particles) {
        p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.3; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= 0.018;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#141b2b";
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
    }
    for (const r of rings) {
        r.rad += (56 - r.rad) * 0.16; r.life -= 0.055;
        ctx.globalAlpha = Math.max(0, r.life);
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.rad, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0 && p.y < innerHeight + 40);
    rings = rings.filter(r => r.life > 0);
    if (particles.length || rings.length) raf = requestAnimationFrame(tick);
}

/* ---------- ท่าทาง ---------- */
const stage = document.getElementById("av");
const EMOTE_TIME = { wave: 1400, jump: 700, dance: 1600, spin: 900 };
let emoteBusy = false;

function emote(name) {
    if (emoteBusy || !EMOTE_TIME[name]) return;
    emoteBusy = true;
    stage.classList.add(name);
    setTimeout(() => { stage.classList.remove(name); emoteBusy = false; }, reduceMotion ? 60 : EMOTE_TIME[name]);
}

document.querySelectorAll("[data-emote]").forEach(btn =>
    btn.addEventListener("click", () => {
        const r = btn.getBoundingClientRect();
        burst(r.right, r.top + r.height / 2, 10, 5);
        emote(btn.dataset.emote);
    })
);

// ตัวละครหันตามเมาส์
if (!reduceMotion) {
    addEventListener("pointermove", e => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        stage.style.setProperty("--ry", (x * 40).toFixed(1) + "deg");
        stage.style.setProperty("--hy", (x * 28).toFixed(1) + "deg");
        stage.style.setProperty("--hx", (-y * 22).toFixed(1) + "deg");
    });
}

/* ---------- แชต ---------- */
// คำถาม-คำตอบในแชต (แก้ข้อความได้ที่นี่)
const CHAT = [
    { q: "แนะนำตัวหน่อย", emote: "wave",
      a: "สวัสดีครับ ผมชื่อธีรเมธ เหลาสุภาพ ชื่อเล่นเปลว เรียนอยู่ชั้น ม.6 โรงเรียนราชดำริ กรุงเทพฯ ครับ" },
    { q: "ทำไมเลือกเรียน IT?", emote: "spin",
      a: "ผมเริ่มจากสร้างเกม Roblox ด้วย AI แต่กลับอธิบายโค้ดของตัวเองไม่ได้ เลยเริ่มเรียนเขียนโปรแกรมอย่างจริงจัง และอยากเรียนที่คณะเทคโนโลยีสารสนเทศ สจล. เพื่อให้เข้าใจลึกกว่าการพึ่งพา AI ครับ" },
    { q: "มีผลงานอะไรบ้าง?", emote: "jump", link: ["#projects", "ไปดูผลงาน →"],
      a: "มีโปรแกรมสแกนเครือข่ายภายในบ้านที่เขียนด้วย Python, H2O ซึ่งเป็น NPC ครู AI ในเกม Roblox และ Builders to 3D! เกมแข่งสร้างบน Roblox ที่ทำด้วยวิธี vibe coding ครับ" },
    { q: "ได้เกียรติบัตรอะไร?", emote: "dance", link: ["#certificates", "ดูเกียรติบัตร →"],
      a: "ผมเรียนจบ Google AI Professional Certificate (7 รายวิชา) และหลักสูตร MY AI BUDDY และได้เกียรติบัตรจาก THAI AI PASSPORT อีก 1 ใบครับ" },
    { q: "ติดต่อได้ทางไหน?", emote: "wave", link: ["#contact", "ไปที่ช่องทางติดต่อ →"],
      a: "ติดต่อผมได้ทางอีเมล pelw.tba@gmail.com หรือดูโค้ดทั้งหมดได้ที่ GitHub ครับ" }
];

// ข้อความตอนคลิกที่ตัวละคร
const POKES = [
    "ฮ่าๆ จั๊กจี้ครับ!",
    "ลองกดคำถามด้านล่างเพื่อคุยกับผมได้นะครับ",
    "ลองกดปุ่มท่าทางข้างตัวผมดูสิครับ",
];

const chatLog = document.getElementById("chat-log");
const chatChips = document.getElementById("chat-chips");
let chatBusy = false, pokeIndex = 0;
const chatQueue = [];

const wait = ms => new Promise(r => setTimeout(r, ms));
const scrollChat = () => { chatLog.scrollTop = chatLog.scrollHeight; };

// แยกตัวอักษรไทยให้สระ/วรรณยุกต์ไม่หลุดจากพยัญชนะตอนพิมพ์
function splitChars(text) {
    if (window.Intl && Intl.Segmenter) {
        return [...new Intl.Segmenter("th", { granularity: "grapheme" }).segment(text)].map(s => s.segment);
    }
    return [...text];
}

function addMessage(side) {
    const msg = document.createElement("div");
    msg.className = "msg " + side;
    chatLog.appendChild(msg);
    scrollChat();
    return msg;
}

async function botSay(text, link) {
    const msg = addMessage("bot");
    msg.innerHTML = `<span class="who">เปลว</span><span class="typing" aria-label="กำลังพิมพ์"><i></i><i></i><i></i></span>`;
    scrollChat();
    if (!reduceMotion) await wait(550);

    msg.innerHTML = `<span class="who">เปลว</span><span class="txt"></span>`;
    const txt = msg.querySelector(".txt");
    if (reduceMotion) {
        txt.textContent = text;
    } else {
        stage.classList.add("talk");
        for (const ch of splitChars(text)) {
            txt.textContent += ch;
            scrollChat();
            await wait(16);
        }
        stage.classList.remove("talk");
    }

    if (link) {
        const a = document.createElement("a");
        a.className = "go";
        a.href = link[0];
        a.textContent = link[1];
        msg.appendChild(document.createElement("br"));
        msg.appendChild(a);
    }
    scrollChat();
}

async function runChat(task) {
    chatQueue.push(task);
    if (chatBusy) return;
    chatBusy = true;
    chatChips.querySelectorAll("button").forEach(b => (b.disabled = true));
    try {
        while (chatQueue.length) {
            await chatQueue.shift()();
        }
    } finally {
        chatBusy = false;
        chatChips.querySelectorAll("button").forEach(b => (b.disabled = false));
    }
}

CHAT.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = item.q;
    btn.addEventListener("click", () => runChat(async () => {
        addMessage("me").textContent = item.q;
        emote(item.emote);
        await botSay(item.a, item.link);
    }));
    chatChips.appendChild(btn);
});

document.getElementById("hit").addEventListener("click", e => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * 0.25, 30, 10);
    emote("jump");
    stage.classList.add("happy");
    setTimeout(() => stage.classList.remove("happy"), 900);
    runChat(() => botSay(POKES[pokeIndex++ % POKES.length]));
});

// ทักทายเมื่อเปิดเว็บ
setTimeout(() => {
    emote("wave");
    runChat(() => botSay("สวัสดีครับ! ผมเปลว ยินดีต้อนรับสู่พอร์ตโฟลิโอของผม กดคำถามด้านล่างเพื่อคุยกับผมได้เลยครับ"));
}, 500);

/* ===== [PDF] กิจกรรม: คลิกรูปเพื่อดูขนาดเต็ม (ถ้าลบส่วนกิจกรรมใน HTML โค้ดนี้จะไม่ทำงานเอง) ===== */
document.querySelectorAll("[data-zoom]").forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".act-card");
        const img = document.getElementById("cert-dialog-img");
        img.src = btn.dataset.zoom;
        img.alt = btn.querySelector("img").alt;
        document.getElementById("cert-dialog-title").textContent = card ? card.querySelector("h3").textContent : "";
        document.getElementById("cert-dialog-issuer").textContent = card ? card.querySelector(".act-tag").textContent : "";
        document.getElementById("cert-dialog-verify").hidden = true;
        certDialog.showModal();
    });
});
reveal([...document.querySelectorAll(".edu-card, .sop-steps > li, .act-card, .hobby-grid > .card")]);
/* ===== จบกิจกรรม ===== */

/* ---------- ตัวเลขสถิตินับขึ้น ---------- */
function countUp(id, target) {
    const el = document.getElementById(id);
    if (reduceMotion) { el.textContent = target; return; }
    const start = performance.now(), dur = 900;
    (function step(now) {
        const t = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step);
    })(start);
}

/* ---------- เริ่มทำงาน ---------- */
renderFilters();
renderProjects();
renderCertificates();
reveal([...document.querySelectorAll(".about-grid > .card, .learning, .apply-list li, .cert-card, .contact-card")]);
countUp("stat-projects", projects.length);
countUp("stat-certs", certificates.length);
countUp("stat-skills", document.querySelectorAll("#skill-list li").length);
document.getElementById("year").textContent = new Date().getFullYear();
