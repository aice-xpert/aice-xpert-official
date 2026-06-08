import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { searchSite } from "@/shared/search/searchIndex";

const POPULAR_SEARCHES = ["Services", "Portfolio", "Careers", "Pricing", "Blog", "Contact"];

interface PopupSearchProps {
  open: boolean;
  onClose: () => void;
}

export default function PopupSearch({ open, onClose }: PopupSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchSite(query), [query]);

  // Reset the query and focus the input fresh every time the popup opens.
  useEffect(() => {
    if (open) {
      setQuery("");
      const id = window.setTimeout(() => inputRef.current?.focus(), 50);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const goTo = (url: string) => {
    onClose();
    navigate(url);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (results.length > 0) goTo(results[0].url);
  };

  return (
    <>
      <div
        className={`at-search-body-overlay ${open ? "active" : ""}`}
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Close search"
      />
      <div className={`at-search-form-toggle ${open ? "active" : ""}`}>
        <div className="container">
          <div className="row mb-60">
            <div className="col-lg-12">
              <div className="at-search-top d-flex justify-content-between align-items-center">
                <div className="at-header-logo at-search-logo">
                  <Link to="/" className="text-decoration-none d-inline-flex align-items-center" onClick={onClose}>
                    <img src="/assets/imgs/template/logo/aice-logo.png" alt="Aice Xpert" width={186} height={40} className="invert-0 brand-logo-shadow" style={{ width: "auto", height: "auto" }} />
                  </Link>
                </div>
                <button type="button" className="at-search-close" onClick={onClose} aria-label="Close search">
                  <i className="fa-light fa-xmark" />
                </button>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="at-search-form">
                <form action="#" onSubmit={handleSubmit} role="search">
                  <div className="at-search-form-input">
                    <input
                      ref={inputRef}
                      type="text"
                      placeholder="Find what you need…"
                      required
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label="Search the site"
                      autoComplete="off"
                    />
                    <span className="at-search-focus-border" />
                    <button className="at-search-form-btn at-btn" type="submit" disabled={results.length === 0}>
                      <span>
                        <span className="text-1">Search</span>
                        <span className="text-2">Search</span>
                      </span>
                      <i className="icon-arrow-right">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="12" viewBox="0 0 14 12" fill="none">
                          <path
                            d="M8.33333 1L13 5.66667M13 5.66667L8.33333 10.3333M13 5.66667H1"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="12" viewBox="0 0 14 12" fill="none">
                          <path
                            d="M8.33333 1L13 5.66667M13 5.66667L8.33333 10.3333M13 5.66667H1"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </i>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {query.trim() ? (
              <div className="col-lg-12">
                <div className="at-categories at-search-results">
                  <h3 className="at-categories-title">
                    {results.length > 0 ? `${results.length} result${results.length > 1 ? "s" : ""}` : "No results"}
                  </h3>
                  {results.length > 0 ? (
                    <ul className="at-search-results-list list-unstyled">
                      {results.map((entry) => (
                        <li key={entry.url}>
                          <button type="button" className="at-search-result-item" onClick={() => goTo(entry.url)}>
                            <span className="at-search-result-item__title">{entry.title}</span>
                            <span className="at-search-result-item__desc">{entry.description}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="at-search-results-empty">
                      Nothing matched &ldquo;{query}&rdquo;. Try a different term, or browse popular searches below.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="col-12">
                <div className="at-categories">
                  <h3 className="at-categories-title">Popular searches</h3>
                  <ul className="at-categories-list">
                    {POPULAR_SEARCHES.map((label) => (
                      <li key={label}>
                        <button type="button" className="at-categories-item" onClick={() => setQuery(label)}>
                          {label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
