/*
  open links to other websites in a new tab.
  links within the lab site stay in the same tab.
*/

{
  const onLoad = () => {
    for (const link of document.querySelectorAll("a[href]")) {
      // only web links (not email, phone or page anchors)
      if (!["http:", "https:"].includes(link.protocol)) continue;
      // skip links to pages on this site
      if (link.hostname === window.location.hostname) continue;
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  };

  // after page loads
  window.addEventListener("load", onLoad);
}
