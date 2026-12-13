import { getSupportedThinkingLevels } from "@earendil-works/pi-ai";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

export default function thinkingShortcuts(pi: ExtensionAPI): void {
	function stepThinking(ctx: ExtensionContext, step: -1 | 1): void {
		if (!ctx.model) return;

		const levels = getSupportedThinkingLevels(ctx.model);
		const current = levels.indexOf(pi.getThinkingLevel());
		const next = levels[current + step];
		if (current >= 0 && next !== undefined) {
			pi.setThinkingLevel(next);
		}
	}

	pi.registerShortcut("alt+,", {
		description: "Decrease thinking effort",
		handler: (ctx) => stepThinking(ctx, -1),
	});
	pi.registerShortcut("alt+.", {
		description: "Increase thinking effort",
		handler: (ctx) => stepThinking(ctx, 1),
	});
}
