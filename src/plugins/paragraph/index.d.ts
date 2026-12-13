import type {} from './locale/keys.js'
/**
 * Create the reusable immutable Paragraph v2 definition.
 *
 * @param {ParagraphV2Config} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{ text: string }>}
 */
export function createParagraphPlugin(config?: ParagraphV2Config): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    text: string;
}>;
export type ParagraphV2Config = {
    /**
     * Placeholder shown for an empty paragraph.
     */
    placeholder?: string;
    /**
     * Whether to acquire the built-in Paragraph stylesheet.
     */
    injectStyles?: boolean;
    /**
     * Additional stylesheet URL acquired with the definition.
     */
    css?: string;
};
