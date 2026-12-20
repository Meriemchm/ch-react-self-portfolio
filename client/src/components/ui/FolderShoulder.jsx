// The curved right shoulder of a file-folder tab: it slopes from the top of
// the tab down to the folder's edge. Styled by `.folder-tab` in index.css.
const FolderShoulder = () => (
  <svg aria-hidden="true" viewBox="0 0 32 40" preserveAspectRatio="none" className="folder-tab-shoulder">
    <path d="M0 0 C11 0 13 8 16 20 C19 32 21 40 32 40 L0 40 Z" />
    <path className="edge" d="M0 0.5 C11 0.5 13 8 16 20 C19 32 21 39.5 32 39.5" vectorEffect="non-scaling-stroke" />
  </svg>
);

export default FolderShoulder;
