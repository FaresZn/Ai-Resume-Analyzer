declare module "pdfjs-dist/build/pdf.mjs" {
    const pdfjs: any;
    export default pdfjs;
}

declare module "pdfjs-dist/build/pdf.worker.mjs?url" {
    const workerSrc: string;
    export default workerSrc;
}