// جمله‌ها رو اینجا عوض کن
const reasons = ["خنده‌ت حالِ بدم رو خوب می‌کنه.", "کنارِ تو می‌تونم خودِ خودم باشم.", "صدات برام آرامشه.", "حتی روزای معمولی با تو خاص می‌شن.", "مهربونیت رو هیچ‌جا ندیدم.", "وقتی ذوق می‌کنی، دلم می‌ره.", "دلم می‌خواد همه‌ی فرداهام تو توشون باشی."];
const pts = [[160, 85], [240, 35], [300, 110], [235, 200], [160, 268], [85, 200], [20, 110], [80, 35]];
const NS = "http://www.w3.org/2000/svg", sky = document.getElementById("sky");
let count = 0;
const make = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e };
const line = (a, b) => sky.prepend(make("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }));
pts.slice(0, reasons.length + 1).forEach((p, i) => {
    if (i === reasons.length) return;
    const g = make("g", { class: "star", tabindex: 0, role: "button", "aria-label": "ستاره " + (i + 1) });
    const hit = make("circle", { cx: p[0], cy: p[1], r: 22, fill: "transparent" });
    const s = make("text", { x: p[0], y: p[1] }); s.textContent = "★";
    g.append(hit, s); sky.append(g);
    const open = () => {
        document.getElementById("msg").textContent = reasons[i];
        if (g.classList.contains("on")) return;
        g.classList.add("on"); count++;
        if (count === reasons.length) {
            const heart = [0, 1, 2, 3, 4, 5, 6, 7];
            // ستاره‌ی هشتم گوشه‌ی آخرِ قلبه
            const last = make("text", { x: pts[7][0], y: pts[7][1], fill: "#ffd27a", "font-size": 34, "text-anchor": "middle", "dominant-baseline": "central" });
            last.textContent = "★"; sky.append(last);
            heart.forEach(j => line(pts[j], pts[(j + 1) % 8]));
            document.getElementById("letter").style.display = "block";
            rain();
        }
    };
    g.onclick = open;
    g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open() } };
});
function rain() {
    for (let i = 0; i < 30; i++) {
        const h = document.createElement("i"); h.textContent = "♥";
        h.style.cssText = `left:${Math.random() * 95}%;font-size:${1 + Math.random() * 1.5}rem;animation-delay:${Math.random() * 1.5}s`;
        document.getElementById("hearts").append(h);
        setTimeout(() => h.remove(), 6000);
    }
}
document.getElementById("more").onclick = () => { rain(); document.getElementById("hug").textContent = "محکم بغلت کردم 🤍" };