f=require('fs'),B=require('zlib');
eval(B.brotliDecompressSync(f.readFileSync(__dirname+'/a'))+'')
