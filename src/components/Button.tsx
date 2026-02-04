interface ButtonText {
	children: string;
	onClick: () => void;
	color?: 'primary' | 'secondary' | 'danger';
}

function Button({ children, onClick, color='primary' }: ButtonText) {
	return (
		<button className={"btn btn-" + color} onClick={onClick}>{children}</button>
	);
}

export default Button
