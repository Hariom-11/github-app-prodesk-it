const input = document.getElementById("searchInput");
const profileCard = document.getElementById("profileCard");
const errorText = document.getElementById("error");
const loadingText = document.getElementById("loading");

// Trigger search on Enter key
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    searchUser();
  }
});

async function searchUser() {
  const username = input.value.trim();

  if (!username) return;

  //----------- Reset UI-----------
  profileCard.classList.add("hidden");
  errorText.classList.add("hidden");
  loadingText.classList.remove("hidden");

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    // -----------Handle 404-----------
    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();

    showProfile(data);

  } catch (error) {
    errorText.textContent = "User not found";
    errorText.classList.remove("hidden");
  } finally {
    loadingText.classList.add("hidden");
  }
}

function showProfile(user) {
  const joinDate = new Date(user.created_at).toDateString();

  profileCard.innerHTML = `
    <img src="${user.avatar_url}" alt="avatar">
    <h2>${user.name || "No Name"}</h2>
    <p>${user.bio || "No bio available"}</p>
    <p><strong>Joined:</strong> ${joinDate}</p>
    <p>
      <a href="${user.blog}" target="_blank">
        ${user.blog ? "Portfolio" : "No Website"}
      </a>
    </p>
  `;

  profileCard.classList.remove("hidden");
}