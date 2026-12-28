const feedButtons = document.querySelectorAll(".feed-tabs button");
const feedHeading = document.querySelector("#feed-heading");
const posts = document.querySelectorAll(".post");
let dataFeed = "all";

function filterPosts() {
  posts.forEach(function (feedPosts) {
    if (
      dataFeed === "all" ||
      feedPosts.getAttribute("data-feed") === dataFeed
    ) {
      feedPosts.style.display = "";
    } else {
      feedPosts.style.display = "none";
    }
  });
}

feedButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    feedButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    dataFeed = button.textContent.toLowerCase();
    feedHeading.textContent = button.textContent + " Posts";
    filterPosts();
  });
});

filterPosts();
