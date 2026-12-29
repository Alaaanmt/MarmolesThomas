export interface MaterialSample {
    id: number;
    color: string;
    detalle?: string | null;
    path: string | null;
    combinaciones?: string[] | null;
}

export function normalizeMaterialSamples(samples: MaterialSample[]): MaterialSample[] {
    return samples.map(sample => {
        if (!sample.detalle) return sample;

        const lines = sample.detalle.split(/\r?\n/);
        const combinationLineIndex = lines.findIndex(line =>
            /^\s*Combina(?:\s+bien)?\s+con\b[^:]*:/i.test(line),
        );

        if (combinationLineIndex === -1) return sample;

        const combinationLine = lines[combinationLineIndex];
        if (combinationLine === undefined) return sample;
        const values = combinationLine
            .replace(/^[^:]*:\s*/, '')
            .replace(/\.\s*$/, '')
            .split(/,\s*|\s+y\s+/i)
            .map(value => value.trim())
            .filter(Boolean);

        return {
            ...sample,
            detalle: lines.filter((_, index) => index !== combinationLineIndex).join('\n').trim(),
            combinaciones: sample.combinaciones?.length ? sample.combinaciones : values,
        };
    });
}
