// Import modules
import { marked } from "marked";
import DOMPurify from "dompurify";

// Feed view
const feedView = document.querySelector("#feed-view");
const feedButtons = document.querySelectorAll(".feed-tabs button");
const feedHeading = document.querySelector("#feed-heading");
const postsContainer = document.querySelector("#posts-container");
const feedStatus = document.querySelector("#feed-status");
const loadMoreButton = document.querySelector("#load-more");
const displayedPosts = new Set();

// Community view
const communityView = document.querySelector("#community-view");
const communityBack = document.querySelector("#community-back");
const communityTitle = document.querySelector("#community-title");
const communityDescription = document.querySelector("#community-description");
const communityPosts = document.querySelector("#community-posts");
const communityLoadMore = document.querySelector("#community-load-more");

let dataFeed = "all";
let nextPage = null;
let isLoading = false;
let currentController = null;
let selectedCommunity = null;
let feedScrollPosition = 0;

function renderMarkdown(container, markdown) {
  const spoilerPattern = /^::: spoiler[ \t]+(.+?)\r?\n([\s\S]*?)^:::[ \t]*$/gm;

  let html = "";
  let lastIndex = 0;

  for (const match of markdown.matchAll(spoilerPattern)) {
    // Render Markdown before the spoiler.
    html += marked.parse(markdown.slice(lastIndex, match.index));

    // Render the spoiler title and its contents separately.
    const title = marked.parseInline(match[1]);
    const content = marked.parse(match[2]);

    // Build the expandable spoiler.
    html += `
      <details>
        <summary>${title}</summary>
        ${content}
      </details>
    `;

    lastIndex = match.index + match[0].length;
  }

  // Render everything after the last spoiler.
  html += marked.parse(markdown.slice(lastIndex));

  // Sanitize the complete HTML before displaying it.
  const safeHtml = DOMPurify.sanitize(html);

  container.innerHTML = safeHtml;
}

function displayCommunity(community) {
  selectedCommunity = community;

  communityTitle.textContent = community.title;

  renderMarkdown(communityDescription, community.description || "");

  showCommunityView();

  const feedType = dataFeed[0].toUpperCase() + dataFeed.slice(1);

  loadPosts(feedType);
}

async function openCommunityByAddress(address) {
  const url = new URL("https://lemmy.world/api/v3/community");
  url.searchParams.set("name", address);

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Community lookup failed: " + response.status);
    }

    const data = await response.json();

    if (!data.community_view?.community) {
      throw new Error("Community not found.");
    }

    displayCommunity(data.community_view.community);
  } catch (error) {
    console.error("Failed to open community:", error);
    communityDescription.textContent =
      "Unable to load this community. Check your connection or community address.";
    showCommunityView();
  }
}

function showCommunityView() {
  feedView.hidden = true;
  communityView.hidden = false;
}

function showFeedView() {
  feedView.hidden = false;
  communityView.hidden = true;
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

  if (selectedCommunity) {
    url.searchParams.delete("type_");
    url.searchParams.set("community_id", selectedCommunity.id);
  } else {
    url.searchParams.delete("community_id");
    url.searchParams.set("type_", feedType);
  }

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

      const targetContainer = selectedCommunity
        ? communityPosts
        : postsContainer;
      const targetLoadMore = selectedCommunity
        ? communityLoadMore
        : loadMoreButton;
      if (!page) {
        targetContainer.replaceChildren();
        displayedPosts.clear();
        nextPage = null;
      }

      // Nextpage exists?
      nextPage = data.next_page;
      if (nextPage) {
        targetLoadMore.style.display = "block";
      } else {
        targetLoadMore.style.display = "none";
      }

      console.log("Saved cursor:", nextPage);
      feedStatus.textContent = "";

      // Checking and validating feeds
      if (!Array.isArray(data.posts)) {
        throw new Error("Invalid posts data");
      }

      if (data.posts.length === 0) {
        loadMoreButton.style.display = "none";
        feedStatus.textContent = "No posts found.";
        return;
      }

      data.posts.forEach(function (postItems) {
        // Required fields validation
        if (
          !postItems.post ||
          !postItems.creator ||
          !postItems.community ||
          !postItems.counts
        ) {
          return;
        }
        if (
          !postItems.post.name ||
          !postItems.post.ap_id ||
          !postItems.creator.name ||
          !postItems.community.title ||
          typeof postItems.counts.score !== "number" ||
          typeof postItems.counts.comments !== "number"
        ) {
          return;
        }

        console.log("Community:", postItems.community);
        // Url validation
        let postUrl;
        try {
          postUrl = new URL(postItems.post.ap_id);
          if (postUrl.protocol !== "http:" && postUrl.protocol !== "https:") {
            return;
          }
        } catch {
          return;
        }

        // Deduplicating feed posts
        const ap_id = postItems.post.ap_id;
        if (displayedPosts.has(ap_id)) {
          return;
        }

        displayedPosts.add(ap_id);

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
        communityName.href = postItems.community.actor_id;
        communityName.addEventListener("click", function (event) {
          event.preventDefault();
          const communityAddress = `${postItems.community.name}@${new URL(postItems.community.actor_id).hostname}`;

          const communityUrl = new URL(window.location.href);
          communityUrl.searchParams.set("community", communityAddress);

          window.history.pushState(
            { community: communityAddress },
            "",
            communityUrl,
          );

          displayCommunity(postItems.community);
        });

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

        let publishedTime;

        if (!postItems.post.published) {
          publishedTime = "Date unavailable";
        } else {
          const publishedDate = new Date(postItems.post.published);

          if (Number.isNaN(publishedDate.getTime())) {
            publishedTime = "Date unavailable";
          } else {
            const elapsedTime = Date.now() - publishedDate.getTime();
            const elapsedMinutes = Math.floor(elapsedTime / 60000);
            const elapsedHours = Math.floor(elapsedMinutes / 60);
            const elapsedDays = Math.floor(elapsedHours / 24);

            if (elapsedMinutes < 1) {
              publishedTime = "Just now";
            } else if (elapsedMinutes < 60) {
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
        const body = document.createElement("div");

        if (postItems.post.body) {
          renderMarkdown(body, postItems.post.body);

          if (postItems.post.body.length > 300) {
            const readMore = document.createElement("button");
            readMore.textContent = "Read more";

            readMore.addEventListener("click", function () {
              renderMarkdown(body, postItems.post.body);
              readMore.remove();
            });

            article.appendChild(body);
            article.appendChild(readMore);
          } else {
            article.appendChild(body);
          }
        }

        article.appendChild(author);
        article.appendChild(time);
        statsContainer.appendChild(score);
        statsContainer.appendChild(comment);
        article.appendChild(statsContainer);

        // Append article to post container
        targetContainer.appendChild(article);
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
// Feed view buttons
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

loadMoreButton.addEventListener("click", function () {
  if (nextPage) {
    loadPosts(dataFeed[0].toUpperCase() + dataFeed.slice(1), nextPage);
  }
});

// Commmunity view buttons
communityBack.addEventListener("click", function () {
  const feedUrl = new URL(window.location.href);
  feedUrl.searchParams.delete("community");

  window.history.replaceState({}, "", feedUrl);

  selectedCommunity = null;
  showFeedView();

  const feedType = dataFeed[0].toUpperCase() + dataFeed.slice(1);

  loadPosts(feedType);

  window.scrollTo(0, feedScrollPosition);
});

window.addEventListener("popstate", function () {
  const address = new URLSearchParams(window.location.search).get("community");

  if (address) {
    openCommunityByAddress(address);
  } else {
    selectedCommunity = null;
    showFeedView();

    const feedType = dataFeed[0].toUpperCase() + dataFeed.slice(1);

    loadPosts(feedType);
  }
});

communityLoadMore.addEventListener("click", function () {
  if (nextPage && selectedCommunity) {
    loadPosts(dataFeed, nextPage);
  }
});

const initialCommunity = new URLSearchParams(window.location.search).get(
  "community",
);

if (initialCommunity) {
  openCommunityByAddress(initialCommunity);
} else {
  loadPosts("Local");
}
