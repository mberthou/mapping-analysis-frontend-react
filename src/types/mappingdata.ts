
export type MappingData = {
    Id: string;
    ProductId: string;
    SampleId: string;
    MeasurementId: string;
    Content: {
        NOSitesX: number;
        NOSitesY: number;
        SiteWidth: number;
        SiteHeight: number;
        SiteX0: number;
        SiteY0: number;
        sites: {
            name: string;
            sel: boolean;
            NOSubs: number;
            subsites: ({
                name: string;
                x: number;
                y: number;
                w: number;
                h: number;
                sel: number;
                Vf?: undefined;
                Ir600V?: undefined;
                Vbr?: undefined;
            } | {
                name: string;
                x: number;
                y: number;
                w: number;
                h: number;
                sel: number;
                Vf: number;
                Ir600V: number;
                Vbr: number;
            })[];
        }[][];
    }
};