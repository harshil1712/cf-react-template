import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import cloudflareLogo from "./assets/cloudflare.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

type LoadState =
  | { status: "loading" }
  | { status: "ready"; name: string }
  | { status: "error"; message: string };

/**
 * Pattern for Yukt-hosted apps: shell/JS paint from R2 immediately, then the
 * first `/api/*` call may wait on the facet DO. Gate the UI on that fetch so
 * users see a skeleton instead of a blank or stale "unknown".
 */
function App() {
  const [count, setCount] = useState(0);
  const [api, setApi] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("./api/");
        if (!res.ok) throw new Error(`API ${res.status}`);
        const data = (await res.json()) as { name?: string };
        if (!cancelled) {
          setApi({ status: "ready", name: data.name ?? "unknown" });
        }
      } catch (err) {
        if (!cancelled) {
          setApi({
            status: "error",
            message: err instanceof Error ? err.message : String(err)
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started with Cloudflare</h1>
          <p>
            Edit <code>src/App.tsx</code> or <code>worker/index.ts</code> and
            save to test <code>HMR</code>
          </p>
        </div>
        <ul
          style={{
            display: "flex",
            gap: "1rem",
            listStyle: "none",
            padding: 0
          }}
        >
          <li>
            <button
              className="counter"
              onClick={() => setCount((count) => count + 1)}
            >
              Count is {count}
            </button>
          </li>
          <li>
            <button
              className="counter"
              onClick={() => {
                setApi({ status: "loading" });
                fetch("./api/")
                  .then((res) => {
                    if (!res.ok) throw new Error(`API ${res.status}`);
                    return res.json() as Promise<{ name?: string }>;
                  })
                  .then((data) =>
                    setApi({ status: "ready", name: data.name ?? "unknown" })
                  )
                  .catch((err) =>
                    setApi({
                      status: "error",
                      message:
                        err instanceof Error ? err.message : String(err)
                    })
                  );
              }}
              aria-label="get name"
              aria-busy={api.status === "loading"}
            >
              {api.status === "loading"
                ? "Loading API…"
                : api.status === "error"
                  ? `API error: ${api.message}`
                  : `Name from API is: ${api.name}`}
            </button>
          </li>
        </ul>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
            <li>
              <a href="https://workers.cloudflare.com/" target="_blank">
                <img className="button-icon" src={cloudflareLogo} alt="" />
                Workers Docs
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
