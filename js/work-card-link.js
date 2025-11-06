document.addEventListener("DOMContentLoaded", (function() {
    const workCards = document.querySelectorAll(".work-card");
    workCards.forEach((card => {
        let targetUrl = "#";
        const cardTitle = card.querySelector(".work-card__title").textContent.trim();
        if (cardTitle === "JapanAnimeMaps") {
            targetUrl = "apps.html"
        } else if (cardTitle === "地域活性化プロジェクト") {
            targetUrl = "loacl-activities.html"
        } else if (cardTitle === "受託開発事例") {
            targetUrl = "contract-development.html"
        }
        card.style.cursor = "pointer";
        card.addEventListener("click", (function(e) {
            e.preventDefault();
            window.location.href = targetUrl
        }
        ));
        const viewButton = card.querySelector(".work-card__view");
        if (viewButton) {
            viewButton.addEventListener("click", (function(e) {
                e.stopPropagation();
                window.location.href = targetUrl
            }
            ))
        }
    }
    ))
}
));
