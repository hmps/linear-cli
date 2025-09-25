/**
 * XmlPrompt - A fluent XML builder for creating structured AI prompts
 *
 * @example
 * import { prompt } from './xml-prompt'
 *
 * const xml = prompt()
 *   .tag('role', 'Assistant')
 *   .open('instructions')
 *   .text('Be helpful')
 *   .close()
 *   .toString()
 */
export class XmlPrompt {
	private parts: string[] = [];
	private tagStack: string[] = [];

	tag(
		name: string,
		content: string,
		attrs?: Record<string, string | number>,
	): this {
		const attrStr = this.buildAttrs(attrs);
		this.parts.push(`<${name}${attrStr}>${content}</${name}>`);
		return this;
	}

	open(name: string, attrs?: Record<string, string | number>): this {
		const attrStr = this.buildAttrs(attrs);
		this.parts.push(`<${name}${attrStr}>`);
		this.tagStack.push(name);
		return this;
	}

	close(name?: string): this {
		const tag = name || this.tagStack.pop();
		if (!tag) throw new Error("No tag to close");
		this.parts.push(`</${tag}>`);
		return this;
	}

	text(content: string): this {
		this.parts.push(content);
		return this;
	}

	// Convenience methods for AI prompts
	system(role: string, expertise?: string): this {
		this.open("system");
		this.tag("role", role);
		if (expertise) this.tag("expertise", expertise);
		return this;
	}

	instruction(content: string, priority?: "low" | "medium" | "high"): this {
		return this.tag(
			"instruction",
			content,
			priority ? { priority } : undefined,
		);
	}

	example(input: string, output: string, rating?: "good" | "bad"): this {
		this.open("example", rating ? { rating } : undefined);
		this.tag("input", input);
		this.tag("output", output);
		return this.close("example");
	}

	examples(
		examples: Array<{ input: string; output: string; rating?: "good" | "bad" }>,
	): this {
		this.open("examples");
		for (const ex of examples) {
			this.example(ex.input, ex.output, ex.rating);
		}
		return this.close("examples");
	}

	rules(ruleList: string[]): this {
		this.open("rules");
		for (const rule of ruleList) {
			this.tag("rule", rule);
		}
		return this.close("rules");
	}

	/**
	 * Creates a block with automatic closing
	 * @example
	 * prompt().block('instructions', xml => xml
	 *   .tag('step', 'First step')
	 *   .tag('step', 'Second step')
	 * )
	 */
	block(
		name: string,
		fn: (xml: XmlPrompt) => void,
		attrs?: Record<string, string | number>,
	): this {
		this.open(name, attrs);
		fn(this);
		return this.close(name);
	}

	toString(): string {
		if (this.tagStack.length > 0) {
			console.warn(`Unclosed tags: ${this.tagStack.join(", ")}`);
		}
		return this.parts.join("\n");
	}

	toPrettyString(indent = 2): string {
		let level = 0;
		return this.parts
			.map((part) => {
				if (part.startsWith("</")) level--;
				const indented = " ".repeat(level * indent) + part;
				if (
					part.startsWith("<") &&
					!part.startsWith("</") &&
					!part.includes("</")
				)
					level++;
				return indented;
			})
			.join("\n");
	}

	private buildAttrs(attrs?: Record<string, string | number>): string {
		if (!attrs) return "";
		return Object.entries(attrs)
			.map(([k, v]) => ` ${k}="${v}"`)
			.join("");
	}
}

/** Factory function to create a new XmlPrompt builder */
export const prompt = () => new XmlPrompt();
