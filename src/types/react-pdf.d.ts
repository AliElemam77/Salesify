declare module 'react-pdf' {
    import { ReactNode } from 'react';

    export interface PDFDocumentProxy {
        numPages: number;
    }

    export interface DocumentProps {
        file: string | ArrayBuffer | null | {
            url: string;
            httpHeaders?: Record<string, string>;
            withCredentials?: boolean;
        };
        onLoadSuccess?: (pdf: PDFDocumentProxy) => void;
        onLoadError?: (error: Error) => void;
        loading?: ReactNode;
        error?: ReactNode;
        noData?: ReactNode;
        children?: ReactNode;
        className?: string;
    }

    export interface PageProps {
        pageNumber: number;
        width?: number;
        scale?: number;
        renderTextLayer?: boolean;
        renderAnnotationLayer?: boolean;
        className?: string;
        loading?: ReactNode;
    }

    export const Document: React.FC<DocumentProps>;
    export const Page: React.FC<PageProps>;

    export const pdfjs: {
        version: string;
        GlobalWorkerOptions: {
            workerSrc: string;
        };
    };
}

declare module 'react-pdf/dist/Page/AnnotationLayer.css';
declare module 'react-pdf/dist/Page/TextLayer.css';
