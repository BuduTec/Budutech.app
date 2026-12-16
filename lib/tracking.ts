declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export const track = (eventName: string, data: Record<string, any> = {}) => {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...data });

  if (typeof (window as any).fbq === "function") {
    try {
      if (eventName === "Lead") {
        (window as any).fbq("track", "Lead", data);
      } else {
        (window as any).fbq("trackCustom", eventName, data);
      }
    } catch (e) {}
  }

  if (typeof (window as any).gtag === "function") {
    try {
      (window as any).gtag("event", eventName, data);
    } catch (e) {}
  }
};
