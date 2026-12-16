// Tee Finder — rule-based interactive style guide.
// The visitor's choices determine a recommendation shown on the page.

const findButton = document.getElementById("findMyTee");
const resetButton = document.getElementById("resetFinder");
const recommendationPanel = document.getElementById("recommendation");

const fitDetails = {
    relaxed: {
        label: "Relaxed fit",
        advice: "Look for a little extra room through the body without losing the shape of the tee."
    },
    oversized: {
        label: "Oversized fit",
        advice: "Try a roomier silhouette with dropped shoulders. Balance the volume with a cleaner bottom half."
    },
    regular: {
        label: "Regular fit",
        advice: "A regular silhouette is a versatile starting point: comfortable through the body without feeling too loose."
    }
};

const colorDetails = {
    black: {
        label: "Black",
        advice: "Black is easy to repeat and works with denim, lighter trousers, and most outer layers."
    },
    burgundy: {
        label: "Burgundy / red",
        advice: "A deeper red adds color while remaining more understated than a bright primary shade."
    },
    neutral: {
        label: "Neutral",
        advice: "Cream, grey, and other muted tones make an easy foundation for layering and mixing textures."
    }
};

const priorityDetails = {
    quality: "Prioritize fabric hand-feel, construction, and how the tee holds its shape after washing.",
    versatility: "Think about how many outfits you can build around the tee before choosing a color or fit.",
    silhouette: "Pay attention to shoulder seams, body length, sleeve shape, and how the tee drapes."
};

function getSelectedValue(groupName) {
    const selected = document.querySelector(`input[name="${groupName}"]:checked`);
    return selected ? selected.value : "";
}

function buildRecommendation() {
    const fit = getSelectedValue("fit");
    const color = getSelectedValue("color");
    const priority = getSelectedValue("priority");

    const title = `${fitDetails[fit].label} / ${colorDetails[color].label}`;
    const paragraphs = [
        `Your starting point: a ${colorDetails[color].label.toLowerCase()} tee with a ${fitDetails[fit].label.toLowerCase()}.`,
        fitDetails[fit].advice,
        colorDetails[color].advice,
        priorityDetails[priority]
    ];

    recommendationPanel.replaceChildren();

    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "YOUR STARTING POINT";

    const heading = document.createElement("h2");
    heading.textContent = title;

    recommendationPanel.append(eyebrow, heading);

    paragraphs.slice(1).forEach((message) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = message;
        recommendationPanel.appendChild(paragraph);
    });

    const tag = document.createElement("span");
    tag.className = "recommendation-tag";
    tag.textContent = "STYLE EXPLORER";
    recommendationPanel.appendChild(tag);
}

function resetFinder() {
    document.querySelector('input[name="fit"][value="relaxed"]').checked = true;
    document.querySelector('input[name="color"][value="black"]').checked = true;
    document.querySelector('input[name="priority"][value="quality"]').checked = true;

    recommendationPanel.replaceChildren();

    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "YOUR STARTING POINT";

    const heading = document.createElement("h2");
    heading.textContent = "Everyday Essential";

    const message = document.createElement("p");
    message.textContent = "Choose your preferences and build a recommendation.";

    const tag = document.createElement("span");
    tag.className = "recommendation-tag";
    tag.textContent = "STYLE EXPLORER";

    recommendationPanel.append(eyebrow, heading, message, tag);
}

findButton.addEventListener("click", buildRecommendation);
resetButton.addEventListener("click", resetFinder);
