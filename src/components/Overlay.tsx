import { Fragment, FC, ReactNode } from "react";
import "../css/Overlay.css";

interface OverlayProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Overlay: FC<OverlayProps> = ({ isOpen, onClose, children }) => {
  return (
    <Fragment>
      {isOpen && (
        <div className="overlay">
          <div className="overlay__background" onClick={onClose} />
          <div className="overlay__container">
            {children}
          </div>
        </div>
      )}
    </Fragment>
  );
}

export default Overlay;