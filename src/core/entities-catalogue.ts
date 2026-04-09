export type Entity = {
	name: string;
	// biome-ignore lint/suspicious/noExplicitAny: entity components accept varying props
	component: React.FunctionComponent<any>;
	descriptor: string;
};
