/** Keep homepage anchors inside this artifact when used from dedicated pages. */
export function homeAnchor(hash: `#${string}`) {
  return `${import.meta.env.BASE_URL}${hash}`;
}
