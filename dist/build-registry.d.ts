export interface RegistryItem {
    slug: string;
    name: string;
    type: 'ui' | 'block' | 'template';
    githubUrl: string;
    requires: string[];
    dependencies?: string[];
}
export declare const buildRegistry: () => void;
