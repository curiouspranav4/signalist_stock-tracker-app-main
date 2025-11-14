"use client";
import React, { useMemo, useState } from "react";

// Minimal WatchlistButton implementation to satisfy page requirements.
// This component focuses on UI contract only. It toggles local state and
// calls onWatchlistChange if provided. Styling hooks match globals.css.

const WatchlistButton = ({
  symbol,
  company,
  isInWatchlist,
  showTrashIcon = false,
  type = "button",
  onWatchlistChange,
}: WatchlistButtonProps) => {
  const [added, setAdded] = useState<boolean>(!!isInWatchlist);

  const label = useMemo(() => {
    if (type === "icon") return added ? "" : "";
    return added ? "Remove from Watchlist" : "Add to Watchlist";
  }, [added, type]);

  const handleClick = () => {
    const next = !added;
    setAdded(next);
    onWatchlistChange?.(symbol, next);
  };

  if (type === "icon") {
    return (
      <button
        title={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
        aria-label={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
        className={`watchlist-icon-btn ${added ? "watchlist-icon-added" : ""}`}
        onClick={handleClick}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={added ? "#FACC15" : "none"}
          stroke="#FACC15"
          strokeWidth="1.5"
          className="watchlist-star"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.385a.563.563 0 00-.182-.557L3.04 10.385a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345l2.125-5.111z"
          />
        </svg>
      </button>
    );
  }

  return (
    <button className={`watchlist-btn ${added ? "watchlist-remove" : ""}`} onClick={handleClick}>
      {showTrashIcon && added ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5 mr-2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m-7 4v6m4-6v6m4-6v6" />
        </svg>
      ) : null}
      <span>{label}</span>
    </button>
  );
};

export default WatchlistButton;














// 'use client';
// import React, { useEffect, useMemo, useState } from "react";

// type WatchlistButtonProps = {
//   symbol: string;
//   company?: string;
//   isInWatchlist?: boolean;
//   showTrashIcon?: boolean;
//   type?: "button" | "submit";
//   onWatchlistChange?: (inWatchlist: boolean) => void;
// };

// const WatchlistButton = ({
//   symbol,
//   company,
//   isInWatchlist,
//   showTrashIcon = false,
//   type = "button",
//   onWatchlistChange,
// }: WatchlistButtonProps) => {
//   const [added, setAdded] = useState<boolean>(!!isInWatchlist);
//   const [loading, setLoading] = useState(false);
//   const symbolUpper = useMemo(() => (symbol || '').toUpperCase().trim(), [symbol]);

//   useEffect(() => {
//     setAdded(!!isInWatchlist);
//   }, [isInWatchlist]);

//   async function toggleWatchlist() {
//     // optimistic update
//     setLoading(true);
//     const prev = added;
//     setAdded(!prev);

//     try {
//       if (!prev) {
//         // add
//         const res = await fetch('/api/watchlist', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           credentials: 'same-origin',
//           body: JSON.stringify({ symbol: symbolUpper, company: company || symbolUpper }),
//         });
//         const data = await res.json();
//         if (!res.ok) throw new Error(data?.error || 'Failed to add');
//       } else {
//         // remove
//         const res = await fetch('/api/watchlist', {
//           method: 'DELETE',
//           headers: { 'Content-Type': 'application/json' },
//           credentials: 'same-origin',
//           body: JSON.stringify({ symbol: symbolUpper }),
//         });
//         const data = await res.json();
//         if (!res.ok) throw new Error(data?.error || 'Failed to remove');
//       }
//       if (typeof onWatchlistChange === 'function') onWatchlistChange(!prev);
//     } catch (err) {
//       // rollback optimistic update on error
//       console.error('watchlist toggle error', err);
//       setAdded(prev);
//       // Optionally show some toast/UI error
//     } finally {
//       setLoading(false);
//     }
//   }

//   const label = added ? (showTrashIcon ? 'Remove' : 'In watchlist') : 'Add to watchlist';

//   return (
//     <button
//       type={type}
//       onClick={toggleWatchlist}
//       className={`inline-flex items-center px-3 py-1 rounded-md border ${added ? 'bg-slate-700 text-white' : 'bg-white text-slate-900'}`}
//       disabled={loading}
//     >
//       {/* simple icon */}
//       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
//         <path strokeLinecap="round" strokeLinejoin="round" d={added ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"} />
//       </svg>
//       <span>{loading ? 'Please wait...' : label}</span>
//     </button>
//   );
// };

// export default WatchlistButton;












// 'use client';
// import React, { useEffect, useMemo, useState } from "react";

// type WatchlistButtonProps = {
//   symbol: string;
//   company?: string;
//   isInWatchlist?: boolean;
//   showTrashIcon?: boolean;
//   type?: "button" | "submit";
//   onWatchlistChange?: (inWatchlist: boolean) => void;
// };

// const WatchlistButton = ({
//   symbol,
//   company,
//   isInWatchlist,
//   showTrashIcon = false,
//   type = "button",
//   onWatchlistChange,
// }: WatchlistButtonProps) => {
//   const [added, setAdded] = useState<boolean>(!!isInWatchlist);
//   const [loading, setLoading] = useState(false);
//   const symbolUpper = useMemo(() => (symbol || '').toUpperCase().trim(), [symbol]);

//   useEffect(() => {
//     setAdded(!!isInWatchlist);
//   }, [isInWatchlist]);

//   async function toggleWatchlist() {
//     setLoading(true);
//     const prev = added;
//     setAdded(!prev); // optimistic update

//     try {
//       const method = prev ? 'DELETE' : 'POST';
//       const body =
//         method === 'POST'
//           ? JSON.stringify({ symbol: symbolUpper, company: company || symbolUpper })
//           : JSON.stringify({ symbol: symbolUpper });

//       const res = await fetch('/api/watchlist', {
//         method,
//         headers: {
//           'Content-Type': 'application/json',
//           'Accept': 'application/json',
//         },
//         credentials: 'same-origin',
//         body,
//       });

//       const contentType = res.headers.get('content-type') || '';

//       if (!res.ok) {
//         if (contentType.includes('application/json')) {
//           const errJson = await res.json().catch(() => ({}));
//           throw new Error(errJson?.error || `Request failed (${res.status})`);
//         } else {
//           // non-json (likely HTML login or error page)
//           const text = await res.text();
//           console.error('Non-JSON response body:', text.slice(0, 1000));
//           if (res.status === 401 || res.status === 403) {
//             throw new Error('You are not authenticated. Please sign in and try again.');
//           }
//           throw new Error(`Server returned status ${res.status}. See console for details.`);
//         }
//       }

//       if (contentType.includes('application/json')) {
//         const data = await res.json().catch(() => ({}));
//         // success
//         if (typeof onWatchlistChange === 'function') onWatchlistChange(!prev);
//       } else {
//         // 200 with HTML — unexpected
//         const text = await res.text();
//         console.error('Expected JSON but got HTML:', text.slice(0, 500));
//         throw new Error('Unexpected server response. See console for details.');
//       }
//     } catch (err: any) {
//       console.error('watchlist toggle error', err);
//       // rollback optimistic update
//       setAdded(prev);
//       // user-friendly message — replace with your toast if you have one
//       try {
//         // prefer nicer UI (toast) if project has one, else fallback to alert
//         // Example: toast?.error(err.message)
//         alert(err?.message || 'Failed to update watchlist');
//       } catch {
//         // ignore
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   const label = added ? (showTrashIcon ? 'Remove' : 'In watchlist') : 'Add to watchlist';

//   return (
//     <button
//       type={type}
//       onClick={toggleWatchlist}
//       className={`inline-flex items-center px-3 py-1 rounded-md border ${added ? 'bg-slate-700 text-white' : 'bg-white text-slate-900'}`}
//       disabled={loading}
//     >
//       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
//         <path strokeLinecap="round" strokeLinejoin="round" d={added ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"} />
//       </svg>
//       <span>{loading ? 'Please wait...' : label}</span>
//     </button>
//   );
// };

// export default WatchlistButton;









// components/WatchlistButton.tsx
// 'use client';
// import React, { useEffect, useMemo, useState } from "react";

// type WatchlistButtonProps = {
//   symbol: string;
//   company?: string;
//   isInWatchlist?: boolean;
//   showTrashIcon?: boolean;
//   type?: "button" | "submit";
//   onWatchlistChange?: (inWatchlist: boolean) => void;
// };

// const WatchlistButton = ({
//   symbol,
//   company,
//   isInWatchlist,
//   showTrashIcon = false,
//   type = "button",
//   onWatchlistChange,
// }: WatchlistButtonProps) => {
//   const [added, setAdded] = useState<boolean>(!!isInWatchlist);
//   const [loading, setLoading] = useState(false);
//   const symbolUpper = useMemo(() => (symbol || "").toUpperCase().trim(), [symbol]);

//   useEffect(() => {
//     setAdded(!!isInWatchlist);
//   }, [isInWatchlist]);

//   async function toggleWatchlist() {
//     setLoading(true);
//     const prev = added;
//     setAdded(!prev); // optimistic update

//     try {
//       const method = prev ? "DELETE" : "POST";
//       const body =
//         method === "POST"
//           ? JSON.stringify({ symbol: symbolUpper, company: company || symbolUpper })
//           : JSON.stringify({ symbol: symbolUpper });

//       const url = `${window.location.origin}/api/watchlist`;
//       const res = await fetch(url, {
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         credentials: "include", // include cookies across origins/ports
//         body,
//       });

//       const contentType = res.headers.get("content-type") || "";

//       if (!res.ok) {
//         if (contentType.includes("application/json")) {
//           const errJson = await res.json().catch(() => ({}));
//           throw new Error(errJson?.error || `Request failed (${res.status})`);
//         } else {
//           // non-json (likely HTML login or error page)
//           const text = await res.text().catch(() => "");
//           console.error("Non-JSON response body:", text.slice(0, 200));
//           if (res.status === 401 || res.status === 403) {
//             throw new Error("You are not authenticated. Please sign in and try again.");
//           }
//           throw new Error(`Server returned status ${res.status}. See console for details.`);
//         }
//       }

//       if (contentType.includes("application/json")) {
//         // success — parse JSON to be safe
//         const data = await res.json().catch(() => ({}));
//         if (typeof onWatchlistChange === "function") onWatchlistChange(!prev);
//       } else {
//         // 200 with HTML — unexpected
//         const text = await res.text().catch(() => "");
//         console.error("Expected JSON but got HTML:", text.slice(0, 500));
//         throw new Error("Unexpected server response. See console for details.");
//       }
//     } catch (err: any) {
//       console.error("watchlist toggle error", err);
//       // rollback optimistic update
//       setAdded(prev);
//       // show friendly message (replace with your toast if available)
//       try {
//         alert(err?.message || "Failed to update watchlist");
//       } catch {
//         // ignore
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   const label = added ? (showTrashIcon ? "Remove" : "In watchlist") : "Add to watchlist";

//   return (
//     <button
//       type={type}
//       onClick={toggleWatchlist}
//       className={`inline-flex items-center px-3 py-1 rounded-md border ${
//         added ? "bg-slate-700 text-white" : "bg-white text-slate-900"
//       }`}
//       disabled={loading}
//     >
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         fill="none"
//         viewBox="0 0 24 24"
//         strokeWidth={1.5}
//         stroke="currentColor"
//         className="w-5 h-5 mr-2"
//       >
//         <path strokeLinecap="round" strokeLinejoin="round" d={added ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"} />
//       </svg>
//       <span>{loading ? "Please wait..." : label}</span>
//     </button>
//   );
// };

// export default WatchlistButton;

