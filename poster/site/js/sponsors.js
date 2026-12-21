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

const track = document.getElementById('sponsorsTrack');
const marquee = document.getElementById('sponsorsMarquee');
const toggleButton = document.getElementById('sponsorsToggle');

function addSponsors(isCopy) {
    sponsors.forEach((sponsor) => {
        const span = document.createElement('span');
        span.classList.add('sponsors__item', `sponsors__item--${sponsor.cls}`);
        span.textContent = sponsor.name;

        if (isCopy) {
            span.setAttribute('aria-hidden', 'true');
        }

        track.appendChild(span);
    });
}

function togglePause() {
    const isPaused = marquee.classList.toggle('paused');
    toggleButton.setAttribute('aria-pressed', isPaused);
}

if (track && marquee && toggleButton) {
    addSponsors(false);
    addSponsors(true);

    marquee.addEventListener('click', togglePause);
    toggleButton.addEventListener('click', togglePause);
}