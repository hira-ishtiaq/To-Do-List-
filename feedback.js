document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  const thanksMessage = document.getElementById("thanksMessage");
  const feedbackList = document.getElementById("feedbackList");

  // Load existing feedbacks on page load
  displayFeedbacks();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const rating = document.getElementById("rating").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !rating || !message) {
      showTemporaryMessage("⚠️ Please fill in all fields!", "#ffebee", "#b30000");
      return;
    }

    // Save feedback to localStorage
    const feedbackData = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbackData.push({ name, email, rating, message, date: new Date().toLocaleString() });
    localStorage.setItem("feedbacks", JSON.stringify(feedbackData));

    // Thank-you message
    showTemporaryMessage(`✅ Thank you for your feedback, <b>${name}</b>!`, "#e8f5e9", "#2e7d32");

    // Update feedback list dynamically
    displayFeedbacks();

    // Reset form
    form.reset();
  });

  function showTemporaryMessage(text, bgColor, color) {
    thanksMessage.innerHTML = text;
    thanksMessage.style.background = bgColor;
    thanksMessage.style.color = color;
    thanksMessage.style.display = "block";
    thanksMessage.style.padding = "10px";
    thanksMessage.style.borderRadius = "15px";
    thanksMessage.style.transition = "opacity 0.5s ease";
    thanksMessage.style.opacity = "1";

    setTimeout(() => {
      thanksMessage.style.opacity = "0";
      setTimeout(() => (thanksMessage.style.display = "none"), 600);
    }, 3000);
  }

  function displayFeedbacks() {
    const feedbackData = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbackList.innerHTML = "";

    if (feedbackData.length === 0) {
      feedbackList.innerHTML = `<p style="color: gray;">No feedback submitted yet.</p>`;
      return;
    }

    feedbackData.forEach((fb) => {
      const feedbackCard = document.createElement("div");
      feedbackCard.classList.add("feedback-card");
      feedbackCard.innerHTML = `
        <p><strong>👤 ${fb.name}</strong> (<i>${fb.email}</i>)</p>
        <p>⭐ Rating: <b>${fb.rating}</b></p>
        <p>💬 ${fb.message}</p>
        <p style="font-size:0.8em; color:gray;">🕒 ${fb.date}</p>
        <hr style="border: none; border-top: 1px solid #ddd;">
      `;
      feedbackList.appendChild(feedbackCard);
    });
  }
});





