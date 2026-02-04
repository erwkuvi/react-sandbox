import { useState } from "react";

interface Props {
	items: string[];
	heading: string;
	onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
	// Hook function
	const [selectedIndex, setSelectedIndex] = useState(-1);

	// items = [];
	// { items.length === 0 ? <p>No item found</p> : null} Instead we used a logical value

	// Event Handler
	// const handleClick = (event: MouseEvent) => console.log(event);
	// onClick={handleClick} an alternative to create them

	return (
		<>
			<h1>{heading}</h1>
			{items.length === 0 && <p>No Item found</p>}
			<ul className="list-group">
				{items.map((item, index) => <li
					className={selectedIndex === index ? "list-group-item active" : "list-group-item"}
					key={item}
					onClick={() => {
						setSelectedIndex(index);
						onSelectItem(item);
					}}
				>
					{item}
				</li>)}
			</ul>
		</>
	);
}

export default ListGroup;
