import { useState } from "react";

function randomCode(length = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = () => {
    let url = longUrl.trim();
    if (url === "") {
      alert("Please enter a long URL");
      return;
    }
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    const code = shortCode.trim() !== "" ? shortCode.trim() : randomCode();

    // Save the short code -> long URL mapping
    const links = JSON.parse(localStorage.getItem("links") || "{}");
    links[code] = url;
    localStorage.setItem("links", JSON.stringify(links));

    const base = window.location.origin + window.location.pathname;
    setShortUrl(`${base}#/${code}`);
  };

  return (
    <div className="container">
      <h1>Link Shrinker</h1>

      <label htmlFor="long-url">Long URL:</label>
      <input
        id="long-url"
        type="text"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />

      <label htmlFor="short-code">Enter short code:</label>
      <input
        id="short-code"
        type="text"
        value={shortCode}
        onChange={(e) => setShortCode(e.target.value)}
      />

      <div className="center">
        <button className="shorten-btn" onClick={handleShorten}>Shorten</button>
      </div>

      {shortUrl && (
        <>
          <label>Short URL</label>
          <div className="short-url">
            <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
          </div>
        </>
      )}
    </div>
  );
}
