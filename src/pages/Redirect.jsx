import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Redirect() {
  const { code } = useParams();
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const links = JSON.parse(localStorage.getItem("links") || "{}");
    if (links[code]) {
      window.location.replace(links[code]);
    } else {
      setNotFound(true);
    }
  }, [code]);

  return (
    <div className="container">
      <h1>{notFound ? "Short link not found" : "Redirecting..."}</h1>
    </div>
  );
}
