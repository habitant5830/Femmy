const feedButtons = document.querySelectorAll(".feed-tabs button");
const feedHeading = document.querySelector("#feed-heading");
const posts = document.querySelectorAll(".post");
const postsContainer = document.querySelector("#posts-container");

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

// Fetch data from lemmy
fetch("https://lemmy.world/api/v3/post/list?type_=All&sort=Hot&limit=5")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    postsContainer.replaceChildren();
    data.posts.forEach(function (postItems) {
      // Create article tag
      const article = document.createElement("article");
      article.classList.add("post");

      // Create community
      const communityName = document.createElement("a");
      communityName.textContent = postItems.community.title;
      communityName.classList.add("community");

      // Create title
      const title = document.createElement("h3");
      title.textContent = postItems.post.name;

      // Create author
      const author = document.createElement("p");
      author.textContent = postItems.creator.name;
      author.classList.add("post-meta");

      // Append items to article
      article.appendChild(communityName);
      article.appendChild(title);

      // Create image
      if (postItems.post.thumbnail_url) {
        const image = document.createElement("img");
        image.src = postItems.post.thumbnail_url;

        article.appendChild(image);
      }

      article.appendChild(author);

      // Append article to post container
      postsContainer.appendChild(article);
    });
  })
  .catch(function (error) {
    console.error("Failed to load posts:", error);
  });
