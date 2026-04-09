import type { Entity } from "../../../core/entities-catalogue";
import {
	isAssistantMessage,
	isUserMessage,
	type Message,
} from "../../../core/message";
import "./blocks-list.css";

type BlocksListProps = {
	blocks: Message[];
	entitiesCatalogue: Entity[];
};

export const BlocksList = ({ blocks, entitiesCatalogue }: BlocksListProps) => (
	<div className="blocks-list">
		{blocks.map((block: Message) => {
			if (isUserMessage(block) || isAssistantMessage(block)) {
				const entityFromCatalogue = entitiesCatalogue.find(
					(item) => item.name === block.type,
				);
				if (!entityFromCatalogue) {
					throw new Error(`Unknown block type: ${block.type}`);
				}

				const Component = entityFromCatalogue.component;

				return <Component key={block.content} {...block} />;
			}

			return null;
		})}
	</div>
);
