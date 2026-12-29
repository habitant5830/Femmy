const feedButtons = document.querySelectorAll(".feed-tabs button");
const feedHeading = document.querySelector("#feed-heading");
const postsContainer = document.querySelector("#posts-container");
const feedStatus = document.querySelector("#feed-status");
const loadMoreButton = document.querySelector("#load-more");
const displayedPosts = new Set();

let dataFeed = "all";
let nextPage = null;
let isLoading = false;
let currentController = null;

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
  // Is already loading?
  if (isLoading && page) {
    return;
  }
  isLoading = true;
  const url = new URL("https://lemmy.world/api/v3/post/list");

  url.searchParams.set("type_", feedType);
  url.searchParams.set("sort", "Hot");
  url.searchParams.set("limit", "20");

  if (page) {
    url.searchParams.set("page_cursor", page);
  }
  loadMoreButton.disabled = true;
  feedStatus.textContent = "Loading posts...";
  const controller = new AbortController();
  currentController = controller;
  fetch(url, { signal: controller.signal })
    .then(function (response) {
      if (!response.ok) {
        const error = new Error(response.status);
        error.name = "HttpError";
        throw error;
      }

      return response.json();
    })

    .then(function (data) {
      if (currentController !== controller) {
        return;
      }
      if (!page) {
        postsContainer.replaceChildren();
        displayedPosts.clear();
      }

      // Nextpage exists?
      nextPage = data.next_page;
      if (nextPage) {
        loadMoreButton.style.display = "block";
      } else {
        loadMoreButton.style.display = "none";
      }

      console.log("Saved cursor:", nextPage);
      feedStatus.textContent = "";
      data.posts.forEach(function (postItems) {
        // Deduplicating feed posts
        const ap_id = postItems.post.ap_id;
        if (displayedPosts.has(ap_id)) {
          return;
        }
        displayedPosts.add(ap_id);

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
        const titleLink = document.createElement("a");

        titleLink.textContent = postItems.post.name;
        titleLink.href = postItems.post.ap_id;
        titleLink.classList.add("heading");

        titleLink.target = "_blank";
        titleLink.rel = "noopener noreferrer";

        title.appendChild(titleLink);

        // Create author
        const author = document.createElement("p");
        author.textContent = postItems.creator.name;
        author.classList.add("post-meta");

        // Create published time
        const publishedDate = new Date(postItems.post.published);
        const elapsedTime = Date.now() - publishedDate.getTime();
        const elapsedMinutes = Math.floor(elapsedTime / 60000);
        const elapsedHours = Math.floor(elapsedMinutes / 60);
        const elapsedDays = Math.floor(elapsedHours / 24);

        let publishedTime;

        if (elapsedMinutes < 60) {
          if (elapsedMinutes === 1) {
            publishedTime = "1 minute ago";
          } else {
            publishedTime = elapsedMinutes + " minutes ago";
          }
        } else if (elapsedHours < 24) {
          if (elapsedHours === 1) {
            publishedTime = "1 hour ago";
          } else {
            publishedTime = elapsedHours + " hours ago";
          }
        } else {
          if (elapsedDays === 1) {
            publishedTime = "1 day ago";
          } else {
            publishedTime = elapsedDays + " days ago";
          }
        }

        const time = document.createElement("p");
        time.textContent = publishedTime;
        time.classList.add("post-meta");

        // Create stats container
        const statsContainer = document.createElement("div");
        const score = document.createElement("p");
        const comment = document.createElement("p");
        score.textContent = "Score: " + postItems.counts.score;
        comment.textContent = "Comments: " + postItems.counts.comments;
        statsContainer.classList.add("post-stats");

        // Append items to article
        article.appendChild(communityName);
        article.appendChild(title);

        // Create image
        if (postItems.post.thumbnail_url) {
          const image = document.createElement("img");
          image.src = postItems.post.thumbnail_url;

          article.appendChild(image);
        }

        // Create body and read more button
        const body = document.createElement("p");
        if (postItems.post.body) {
          if (postItems.post.body.length > 300) {
            body.textContent = postItems.post.body.slice(0, 300) + "...";

            const readMore = document.createElement("button");
            readMore.textContent = "Read more";

            readMore.addEventListener("click", function () {
              body.textContent = postItems.post.body;
              readMore.remove();
            });

            article.appendChild(body);
            article.appendChild(readMore);
          } else {
            body.textContent = postItems.post.body;
            article.appendChild(body);
          }
        }

        article.appendChild(author);
        article.appendChild(time);
        statsContainer.appendChild(score);
        statsContainer.appendChild(comment);
        article.appendChild(statsContainer);

        // Append article to post container
        postsContainer.appendChild(article);
      });
    })
    .catch(function (error) {
      if (controller.signal.aborted || currentController !== controller) {
        return;
      }

      console.error("Failed to load posts:", error);

      if (error.name === "HttpError") {
        feedStatus.textContent = "Server error: " + error.message;
      } else {
        feedStatus.textContent =
          "Failed to load posts. Check your connection and try again.";
      }
    })
    .finally(function () {
      if (currentController === controller) {
        isLoading = false;
        loadMoreButton.disabled = false;
      }
    });
}

// Event listeners

feedButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (currentController) {
      currentController.abort();
    }
    feedButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    dataFeed = button.textContent.toLowerCase();
    nextPage = null;
    loadPosts(button.textContent);
    feedHeading.textContent = button.textContent + " Posts";
  });
});

// Load more button
loadMoreButton.addEventListener("click", function () {
  if (nextPage) {
    loadPosts(dataFeed[0].toUpperCase() + dataFeed.slice(1), nextPage);
  }
});

loadPosts("Local");
