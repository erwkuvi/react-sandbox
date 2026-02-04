import { useState } from "react";

interface Props {
	maxChar?: number;
	children: string;
}

function ExpandableText({ maxChar = 100, children }: Props) {
	const [summarize, setSummarize] = useState(false);
		if (children.length <= maxChar)
			return <p>{children}</p>
		return (
		<>
			<p>{!summarize ? children : children.substring(0, maxChar) + ' ...'}</p>
			<button onClick={() => setSummarize(!summarize)}> {summarize ? 'More' : 'Less'} </button>
		</>
		)

}

		export default ExpandableText;
