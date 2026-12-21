const sponsors = [
    {name: "NORDLYS", cls: "archivo"},
    {name: "brenn", cls: "grotesk"},
    {name: "FJORÅ", cls: "oswald"},
    {name: "POLARIS", cls: "mono"},
    {name: "Havna", cls: "archivo"},
    {name: "STRØM FM", cls: "grotesk"},
    {name: "KOLDT", cls: "oswald"},
    {name: "midnatt_06", cls: "mono"},
];

const track = document.getElementById('marqueeTrack');
const marquee = document.getElementById('marquee');

function addSponsors() {
    sponsors.forEach((sponsor) => {
        const span = document.createElement('span');
        span.classList.add('sponsor', `sponsor--${sponsor.cls}`);
        span.textContent = sponsor.name;
        track.appendChild(span);
    });
}

if (track && marquee) {
    marquee.addEventListener('click', () => {
        marquee.classList.toggle('paused');
    });

    addSponsors();
    addSponsors();
}