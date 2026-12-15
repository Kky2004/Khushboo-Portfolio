import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

// One accessible modal for every project demo. Uses the native <dialog>
// element: focus is trapped, Esc closes, and it renders in the top layer.
export default function VideoModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();

    if (!project) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="video-modal-title"
      className="w-[min(960px,calc(100vw-2rem))] max-w-none rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-4 px-1">
            <h3 id="video-modal-title" className="text-base font-semibold sm:text-lg">
              {project.title} <span className="text-muted">· demo</span>
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="icon-btn h-9 w-9"
              aria-label="Close video"
              autoFocus
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
          <video
            key={project.video}
            src={project.video}
            poster={project.poster}
            controls
            autoPlay
            playsInline
            className="aspect-video w-full rounded-xl bg-black"
          >
            Your browser does not support embedded video.
          </video>
        </div>
      )}
    </dialog>
  );
}
