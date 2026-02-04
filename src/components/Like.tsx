import { useState } from "react";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";

interface Props{
	size: number;
	onClicked: () => void;
}

function Like({onClicked, size}: Props){
	const [activedLike, setActiveLike] = useState(false);

	const toggle = () => {
		setActiveLike(!activedLike);
		onClicked();
	}

	if (activedLike)
		return <FcLike onClick={toggle} size={size}/>;
	return <FcLikePlaceholder size={size} onClick={toggle} />
}

export default Like;
