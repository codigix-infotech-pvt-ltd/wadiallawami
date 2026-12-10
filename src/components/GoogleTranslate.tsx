"use client";

import { useEffect } from "react";

export default function GoogleTranslate({ isSolid, id = "google_translate_element" }: { isSolid?: boolean, id?: string }) {
  // Inject Google Translate Script
  useEffect(() => {
    // Only inject the script tag once per page
    if (!document.getElementById("google-translate-script")) {
      const addScript = document.createElement("script");
      addScript.id = "google-translate-script";
      addScript.setAttribute("src", "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit");
      document.body.appendChild(addScript);
    }

    // Attach this specific instance to the global init queue
    const initInstance = () => {
      const google = (window as any).google;
      if (!google?.translate?.TranslateElement) return;

      const container = document.getElementById(id);
      if (!container || container.children.length > 0) return;

      try {
        new google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,ar",
            layout: google.translate.TranslateElement.InlineLayout?.SIMPLE ?? 0
          },
          id
        );
      } catch (e) {
        console.error("Google Translate initialization error:", e);
      }
    };

    if ((window as any).google?.translate?.TranslateElement) {
      initInstance();
    } else {
      (window as any).__gt_queue = (window as any).__gt_queue || [];
      (window as any).__gt_queue.push(initInstance);

      if (!(window as any).googleTranslateElementInit) {
        (window as any).googleTranslateElementInit = () => {
          const runQueue = () => {
            const queue = (window as any).__gt_queue || [];
            while (queue.length > 0) {
              const fn = queue.shift();
              fn?.();
            }
          };

          if ((window as any).google?.translate?.TranslateElement) {
            runQueue();
          } else {
            const timer = setInterval(() => {
              if ((window as any).google?.translate?.TranslateElement) {
                clearInterval(timer);
                runQueue();
              }
            }, 100);
            setTimeout(() => clearInterval(timer), 5000);
          }
        };
      }
    }

    return () => {
      if ((window as any).__gt_queue) {
        (window as any).__gt_queue = (window as any).__gt_queue.filter((fn: any) => fn !== initInstance);
      }
    };
  }, [id]);

  return (
    <>
      <style>{`
        /* Remove the top translation banner that Google injects */
        .goog-te-banner-frame { display: none !important; }
        body { top: 0px !important; }
        
        /* Clean up the Google widget appearance to match the theme */
        .goog-te-gadget {
          font-family: inherit !important;
          color: transparent !important; /* Hides "Powered by" text */
          white-space: nowrap;
        }
        
        .goog-te-gadget .goog-te-combo {
          margin: 0 !important;
          padding: 6px 14px !important;
          border-radius: 9999px !important;
          border: 1px solid ${isSolid ? "rgba(4, 47, 28, 0.1)" : "rgba(255, 255, 255, 0.2)"} !important;
          background-color: ${isSolid ? "rgba(4, 47, 28, 0.05)" : "rgba(255, 255, 255, 0.1)"} !important;
          color: ${isSolid ? "#042f1c" : "white"} !important;
          font-size: 13.5px !important;
          font-weight: 600 !important;
          cursor: pointer !important;
          outline: none !important;
          transition: all 0.2s ease !important;
        }

        .goog-te-gadget .goog-te-combo:hover {
          background-color: ${isSolid ? "rgba(4, 47, 28, 0.1)" : "rgba(255, 255, 255, 0.2)"} !important;
        }

        /* Hide the Google logo and extra links */
        .goog-logo-link { display: none !important; }
        .goog-te-gadget > span > a { display: none !important; }

        /* User custom layout fixes */
        .skiptranslate.goog-te-gadget {
            display: flex !important;
        }
        div#\\:0\\.targetLanguage {
            display: flex !important;
            display: flex !important;
    border-radius: 50px;
    padding: 8px;
    background: transparent;
    color: white;
        }
        .VIpgJd-ZVi9od-xl07Ob-lTBxed {
            display: flex !important;
        }
            .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed span{
            color:white;
            }
      `}</style>

      {/* The container where Google injects its native dropdown securely */}
      <div id={id} className="flex items-center h-9"></div>
    </>
  );
}
