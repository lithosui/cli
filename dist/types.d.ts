export type PackageManager = 'auto' | 'npm' | 'pnpm' | 'yarn' | 'bun';
export interface ImportRewriteRule {
    /** Substring or path prefix to match in relative/internal import specifiers. */
    from: string;
    /** Replacement alias or relative prefix in the consumer project. */
    to: string;
}
export interface CliConfig {
    /** Optional URL or local file path pointing to a registry.json manifest. */
    registryUrl?: string;
    /** Target directory aliases keyed by category name (e.g. components, utils, core). */
    aliases: Record<string, string>;
    /** Path to the consumer's main CSS entry file. */
    css: string;
    /** Preferred package manager for installing missing npm dependencies. */
    packageManager?: PackageManager;
    /** Optional declarative import-rewrite rules. */
    importRules?: ImportRewriteRule[];
}
export interface RegistryItem {
    slug: string;
    category?: string;
    /** Relative file path or absolute URL for the primary file. */
    url?: string;
    /** List of file paths relative to `baseUrl` (or full URLs) included in this item. */
    files: string[];
    /** Other registry item slugs or file paths required by this item. */
    requires?: string[];
    /** Runtime npm dependencies to install in the consumer project. */
    dependencies?: string[];
    /** Dev npm dependencies to install in the consumer project. */
    devDependencies?: string[];
    /** Optional extra metadata for consumer tooling. */
    meta?: Record<string, unknown>;
}
export interface RegistrySchema {
    schemaVersion: 1;
    name: string;
    /** Base URL or local directory prepended to relative file paths. */
    baseUrl: string;
    items: Record<string, RegistryItem>;
}
export interface CreateCliOptions {
    /** Display name printed in CLI help output (e.g. "lithos-ui"). */
    name?: string;
    /** Config filename inside the consumer project root (default: "lithos.json"). */
    configFile?: string;
    /** Default registry.json URL or path if not specified in the project config. */
    defaultRegistryUrl?: string;
    /** Default aliases written during `init` and used as fallbacks. */
    defaultAliases?: Record<string, string>;
    /** Default CSS entry path written during `init`. */
    defaultCss?: string;
    /** Default import-rewrite rules applied to downloaded files. */
    importRules?: ImportRewriteRule[];
    /** Optional hook to inject extra file requirements for a given registry item. */
    resolveExtraRequires?: (item: RegistryItem, allRequired: Set<string>) => void;
}
