import { useEffect } from "react";
import { MdClose, MdDownload } from "react-icons/md";
import { smoother } from "./Navbar";
import "./styles/ResumePreview.css";

const RESUME_FILE = "Michael Usidamen Resume.pdf";
const RESUME_PATH = `/${encodeURIComponent(RESUME_FILE)}`;

type ResumePreviewProps = {
  open: boolean;
  onClose: () => void;
};

const ResumePreview = ({ open, onClose }: ResumePreviewProps) => {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    smoother?.paused(true);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflowY = previousOverflow || "auto";
      smoother?.paused(false);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="resume-overlay" role="dialog" aria-modal="true" aria-label="Resume preview">
      <button
        className="resume-overlay-backdrop"
        aria-label="Close resume preview"
        onClick={onClose}
        data-cursor="disable"
      />
      <div className="resume-modal">
        <div className="resume-modal-header">
          <div>
            <p>Resume preview</p>
            <h3>Michael Usidamen</h3>
          </div>
          <div className="resume-modal-actions">
            <a
              className="resume-download"
              href={RESUME_PATH}
              download={RESUME_FILE}
              data-cursor="disable"
            >
              <MdDownload />
              Download
            </a>
            <button
              className="resume-close"
              onClick={onClose}
              aria-label="Close resume preview"
              data-cursor="disable"
            >
              <MdClose />
            </button>
          </div>
        </div>
        <iframe
          className="resume-frame"
          src={`${RESUME_PATH}#toolbar=1&navpanes=0`}
          title="Michael Usidamen Resume"
        />
      </div>
    </div>
  );
};

export default ResumePreview;
