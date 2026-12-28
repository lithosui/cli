export declare const getProjectRoot: (startDir?: string) => string;
export interface LithosConfig {
    aliases: {
        components: string;
        blocks: string;
        templates: string;
        utils: string;
        core: string;
    };
    css: string;
}
export declare const getConfig: () => LithosConfig;
export declare const fetchFile: (url: string) => Promise<string>;
export declare const getLocalDestination: (repoPath: string, config: LithosConfig) => string;
export declare const rewriteImports: (content: string, sourceRepoPath: string, requires: string[], config: LithosConfig) => string;
export declare const ensureDir: (filePath: string) => void;
export declare const promptUser: (question: string) => Promise<boolean>;
export declare const getPackageManager: () => 'npm' | 'yarn' | 'pnpm' | 'bun';
export declare const installDependencies: (deps: string[], isDev?: boolean) => void;
