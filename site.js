// Marks the section you are reading in the index. Without it the index is still a list of links.
// A classic script, not a module: modules are refused over file://, where the preview is opened.

// The section being read is the last one whose heading has passed the reading line.
function currentIndex(tops, line) {
  let current = 0;
  tops.forEach((top, i) => {
    if (top <= line) current = i;
  });
  return current;
}

if (typeof document !== "undefined") {
  const links = [...document.querySelectorAll(".toc a")];
  const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));

  if (links.length > 1 && heads.every(Boolean)) {
    const LINE = 140; // px from the top of the viewport
    let marked = null;

    const mark = () => {
      const tops = heads.map((h) => h.getBoundingClientRect().top);
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const link = links[atEnd ? links.length - 1 : currentIndex(tops, LINE)];
      if (link === marked) return;
      marked?.removeAttribute("aria-current");
      link.setAttribute("aria-current", "location");
      marked = link;
    };

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        mark();
      });
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    // The memes load lazily and change every heading's position: measure again
    // when they land, and on any later reflow, or the mark goes stale.
    addEventListener("load", onScroll);
    new ResizeObserver(onScroll).observe(document.body);
    mark();
  }
}
