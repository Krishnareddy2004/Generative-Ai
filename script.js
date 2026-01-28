const socialIconButtons = document.getElementsByClassName("social-icon");

function postToSocialMedia(classList) {
    const content = `Check out my Generative AI Project 🚀\n${window.location.href}`;

    if (classList.contains("twitter")) {
        window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`,
            "_blank"
        );
    } else if (classList.contains("linkedin")) {
        window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
            "_blank"
        );
    } else if (classList.contains("whatsapp")) {
        window.open(
            `https://api.whatsapp.com/send?text=${encodeURIComponent(content)}`,
            "_blank"
        );
    }
}

const skillIcon = document.getElementsByClassName("tooltip");
const descriptionDiv = document.getElementsByClassName("about-section");

function updateDescription(id) {
    let description = "";

    switch (id) {
        case "googleColab":
            description = "Google Colab: User-friendly cloud-based coding platform.";
            break;
        case "gradio":
            description = "Gradio: Quickly build AI web interfaces.";
            break;
        case "openAi":
            description = "OpenAI: Powerful language models and APIs.";
            break;
        case "playHt":
            description = "PlayHT: AI-powered voice generation.";
            break;
        case "huggingFace":
            description = "Hugging Face: Open-source ML model hub.";
            break;
        case "langChain":
            description = "LangChain: Build apps with LLMs + data.";
            break;
        default:
            description = "Click an icon to see details.";
    }

    for (let i = 0; i < descriptionDiv.length; i++) {
        descriptionDiv[i].textContent = description;
    }
}

for (let i = 0; i < skillIcon.length; i++) {
    skillIcon[i].addEventListener("click", (e) => {
        updateDescription(e.currentTarget.id);
    });
}

updateDescription("googleColab");
