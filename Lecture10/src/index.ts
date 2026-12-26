// Buffer Besic
// const buf: Buffer = Buffer.from("Hello ");
// const buf2 = Buffer.from("World");

import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

// import { readFile } from "node:fs/promises";

// const finalBuf = Buffer.concat([buf, buf2]);

// console.log(finalBuf.toString());

// Buffer Alllocation
// const emptyBuffer = Buffer.alloc(5);
// console.log(emptyBuffer);

// Filehandeling
// const txtData = await readFile("text.txt");

// console.log(txtData.toString());

// ---------------PipeLine------------------

async function copy() {
  await pipeline(createReadStream("text.txt"), createWriteStream("copy.txt"));
}

copy();
