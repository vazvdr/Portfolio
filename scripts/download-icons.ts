import fs from 'node:fs/promises';
import path from 'node:path';

import { icons } from '../src/constants/icons';

const outputDir = path.resolve(
    'C:/Users/Vanderson/Desktop/WorkSpaceVSCode/portfolio/public/icons'
);

const contentTypeToExtension: Record<string, string> = {
    'image/svg+xml': '.svg',
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'image/avif': '.avif',
};

async function downloadIcon(name: string, url: string) {
    try {
        console.log(`Baixando ${name}...`);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status} ${response.statusText}`
            );
        }

        const contentType =
            response.headers.get('content-type')?.split(';')[0] ||
            'application/octet-stream';

        const extension = contentTypeToExtension[contentType];

        if (!extension) {
            throw new Error(
                `Tipo de conteúdo não suportado: ${contentType}`
            );
        }

        const filePath = path.join(outputDir, `${name}${extension}`);
        const buffer = Buffer.from(await response.arrayBuffer());

        await fs.writeFile(filePath, buffer);

        console.log(`✓ ${name}${extension}`);
    } catch (error) {
        console.error(
            `✗ Erro ao baixar ${name}:`,
            error instanceof Error ? error.message : error
        );
    }
}

async function main() {
    await fs.mkdir(outputDir, { recursive: true });

    const entries = Object.entries(icons);

    console.log(`\nEncontrados ${entries.length} ícones.\n`);

    for (const [name, url] of entries) {
        await downloadIcon(name, url);
    }

    console.log('\nDownload concluído!');
}

main().catch((error) => {
    console.error('\nErro inesperado:', error);
    process.exit(1);
});