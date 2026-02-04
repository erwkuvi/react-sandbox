import type { ReactNode } from "react";

interface Props {
	children: ReactNode;
	onClose: () => void;
}

function Alert({ children, onClose }: Props) {
	return (
		<>
			<div className="alert alert-primary alert-dismissible fade show">
				{children}
				<button className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={onClose}></button>
			</div>
		</>
	)
}

export default Alert
