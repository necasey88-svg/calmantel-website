"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

function getLinkEvent(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href") || "";
  const label = anchor.textContent?.trim().replace(/\s+/g, " ").slice(0, 120) || href;

  if (href.startsWith("tel:")) {
    return {
      name: "phone_click",
      leadType: "phone",
      params: {
        phone_number: href.replace("tel:", ""),
        link_text: label,
      },
    };
  }

  if (href.includes("bookings.cloud.microsoft") || href.includes("outlook.office.com/book")) {
    return {
      name: "booking_click",
      leadType: "booking",
      params: {
        destination: href,
        link_text: label,
      },
    };
  }

  if (href.startsWith("/booking")) {
    return {
      name: "booking_page_click",
      leadType: "booking_page",
      params: {
        destination: href,
        link_text: label,
      },
    };
  }

  if (href.startsWith("/contact?topic=dublin-visit")) {
    return {
      name: "dublin_visit_request_click",
      leadType: "dublin_visit_request",
      params: {
        destination: href,
        link_text: label,
      },
    };
  }

  if (href === "/fireplaces/gas-inserts" || href.startsWith("/fireplaces/gas-inserts/") || href.startsWith("/fireplaces/gas-inserts?")) {
    return {
      name: "gas_inserts_page_click",
      leadType: "gas_inserts",
      params: {
        destination: href,
        link_text: label,
      },
    };
  }

  if (href === "/estimate") {
    return {
      name: "estimate_link_click",
      leadType: "estimate",
      params: {
        destination: href,
        link_text: label,
      },
    };
  }

  if (href === "/instant-estimate") {
    return {
      name: "instant_pricing_click",
      leadType: "instant_pricing",
      params: {
        destination: href,
        link_text: label,
      },
    };
  }

  return null;
}

export default function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const linkEvent = getLinkEvent(anchor);
      if (!linkEvent) return;

      trackEvent(linkEvent.name, {
        ...linkEvent.params,
        page_path: window.location.pathname,
      });
      trackEvent("qualify_lead", {
        lead_type: linkEvent.leadType,
        ...linkEvent.params,
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  return null;
}
