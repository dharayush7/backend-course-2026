// import { readFile } from "node:fs";
// // // pnpm i  @types/node -D
// // // text -> save -> binary -> encode -> "utf-8"
// readFile("text.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err.message);
//   }
//   console.log(data);
// });

// text.txt -> find -> load -> ram -> read -> decode -> output
// Sync process

// const delay = (ms: number): Promise<void> =>
//   new Promise((resolve) => setTimeout(resolve, ms));

// console.log("hi");

// delay(500).then(() => {
//   console.log("hi2");
//   delay(500).then(() => {
//     console.log("hi3");
//   });
// });
