const feedButtons = document.querySelectorAll(".feed-tabs button");
const feedHeading = document.querySelector("#feed-heading");
const postsContainer = document.querySelector("#posts-container");
const feedStatus = document.querySelector("#feed-status");
const loadMoreButton = document.querySelector("#load-more");

let dataFeed = "all";
let nextPage = null;

function filterPosts() {
  postsContainer.querySelectorAll(".post").forEach(function (feedPosts) {
    if (dataFeed === "all" || feedPosts.dataset.instance === "lemmy.world") {
      feedPosts.style.display = "";
    } else {
      feedPosts.style.display = "none";
    }
  });
}

// Fetch data from lemmy
function loadPosts(feedType, page = null) {
  const url = new URL("https://lemmy.world/api/v3/post/list");

  url.searchParams.set("type_", feedType);
  url.searchParams.set("sort", "Hot");
  url.searchParams.set("limit", "20");

  if (page) {
    url.searchParams.set("page_cursor", page);
  }
  loadMoreButton.disabled = true;
  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (!page) {
        postsContainer.replaceChildren();
      }
      nextPage = data.next_page;
      console.log("Saved cursor:", nextPage);
      feedStatus.textContent = "";
      data.posts.forEach(function (postItems) {
        const postUrl = new URL(postItems.post.ap_id);
        console.log(
          "Instance:",
          postUrl.hostname,
          "| Is local:",
          postUrl.hostname === "lemmy.world",
        );
        // Create article tag
        const article = document.createElement("article");
        article.dataset.instance = postUrl.hostname;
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
      feedStatus.textContent =
        "Failed to load posts. Check your connection and try again.";
    })
    .finally(function () {
      loadMoreButton.disabled = false;
    });
}

// Event listeners

feedButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    feedButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    dataFeed = button.textContent.toLowerCase();
    nextPage = null;
    loadPosts(button.textContent);
    feedHeading.textContent = button.textContent + " Posts";
    filterPosts();
  });
});

loadMoreButton.addEventListener("click", function () {
  if (nextPage) {
    loadPosts(dataFeed[0].toUpperCase() + dataFeed.slice(1), nextPage);
  }
});

loadPosts("Local");
