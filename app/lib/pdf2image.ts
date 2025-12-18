export interface PdfConversionResult {
    imageUrl: string;
    file: File | null;
    error?: string;
}

let pdfjs: any = null;
let loadPromise: Promise<any> | null = null;

async function loadPdfJs(): Promise<any> {
    if (typeof window === "undefined") {
        throw new Error("PDF.js cannot be loaded during SSR");
    }

    if (pdfjs) return pdfjs;
    if (loadPromise) return loadPromise;

    loadPromise = (async () => {
        const pdfjsModule = await import("pdfjs-dist/build/pdf.mjs");
        const workerUrl = (await import("pdfjs-dist/build/pdf.worker.mjs?url")).default;

        const lib = (pdfjsModule as any)?.default ?? pdfjsModule;
        lib.GlobalWorkerOptions.workerSrc = workerUrl;

        pdfjs = lib;
        return lib;
    })();

    return loadPromise;
}

export async function convertPdfToImage(file: File): Promise<PdfConversionResult> {
    if (typeof window === "undefined") {
        return { imageUrl: "", file: null, error: "PDF conversion not available on server" };
    }

    try {
        const lib = await loadPdfJs();

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await lib.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(1);

        const viewport = page.getViewport({ scale: 3 });

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return { imageUrl: "", file: null, error: "Canvas 2D context not available" };

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        ctx.imageSmoothingEnabled = true;
        // @ts-ignore
        ctx.imageSmoothingQuality = "high";

        await page.render({ canvasContext: ctx, viewport, canvas } as any).promise;

        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob((b) => resolve(b), "image/png", 1.0)
        );

        if (!blob) return { imageUrl: "", file: null, error: "Failed to create image blob" };

        const originalName = file.name.replace(/\.pdf$/i, "");
        const imageFile = new File([blob], `${originalName}.png`, { type: "image/png" });

        return { imageUrl: URL.createObjectURL(blob), file: imageFile };
    } catch (err) {
        return { imageUrl: "", file: null, error: `Failed to convert PDF: ${String(err)}` };
    }
}
