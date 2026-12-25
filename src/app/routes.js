export const routes = {
  home: () => "#/",
  class: (classId, slide = 1) => `#/clase/${classId}/${Math.max(1, slide)}`
};

export function parseHash(hash = "") {
  const clean = (hash || "").replace(/^#\/?/, "").replace(/\/+$/, "");
  if (!clean) return { name: "home" };

  const parts = clean.split("/").map((part) => decodeURIComponent(part));
  if (parts[0] === "clase" && parts[1]) {
    const slide = Number.parseInt(parts[2] || "1", 10);
    return {
      name: "class",
      classId: parts[1],
      slide: Number.isFinite(slide) && slide > 0 ? slide : 1
    };
  }

  return { name: "not-found", raw: clean };
}
