document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const button = document.getElementById("loadDataBtn");

  button.addEventListener("click", async () => {
    try {
      
      let article = document.getElementById("ipArticle");
      if (!article) {
        article = document.createElement("article");
        article.id = "ipArticle";
        content.appendChild(article);
      }
      article.innerHTML = "<p>Loading...</p>";

     
      const response = await fetch("https://ipwho.is");
      const data = await response.json();

      article.innerHTML = `
        <h3>Your IP Address:</h3>
        <p>${data.ip}</p>
        <h3>Location:</h3>
        <p>${data.city}, ${data.region}, ${data.country}</p>
      `;
    } catch (error) {
      console.error("Error fetching IP:", error);
      article.innerHTML = "<p>Failed to fetch IP info. Try again later.</p>";
    }
  });
});