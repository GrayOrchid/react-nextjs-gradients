
export interface Gradient {
    name: string;
    colorCategory?: string;
    colors: {
        color: string;
        percent?: any;
    }[];
}
export interface Navigation {
    text: string,
    link: string,
}
export interface Contacts {
    item: React.ReactNode;
    link: string,
}