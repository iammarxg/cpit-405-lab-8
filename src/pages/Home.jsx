import { useState } from "react";

const BASE_URL = "https://cpt405.co/";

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
    if (longUrl.trim() === "") {
      alert("Please enter a long URL");
      return;
    }
    const code = shortCode.trim() !== "" ? shortCode.trim() : randomCode();
    setShortUrl(BASE_URL + code);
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
          <div className="short-url">{shortUrl}</div>
        </>
      )}
    </div>
  );
}
