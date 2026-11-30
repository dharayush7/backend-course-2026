// const getName = () =>
//   new Promise<string>((resolve) => {
//     setTimeout(() => {
//       resolve("Ayush");
//     }, 2000);
//   });

// const name = getName();
// console.log(name);

// Sync process -> time taking -> values ko exce karne ka tarika

// getName().then((name) => {
//   console.log(name);

//   //   505 lines code
// });

// // Async

// async function main() {
//   const name = await getName();
//   const upName = await name.toUpperCase();
// }

// main();

// const getName = () =>
//   new Promise<string>((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Ayush");
//     }, 2000);
//   });

// const getAdd = () =>
//   new Promise<string>((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Satna");
//     }, 2000);
//   });

//   -----------try/ catch / finally ----------

// async function main() {
//   //   const v = "ghjkl";
//   //   const num = Number(v);
//   //   console.log(isNaN(num));

//   let isLoading = false;

//   try {
//     isLoading = true;
//     const name = await getName();

//     console.log(name);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     isLoading = false;
//   }

//   console.log(isLoading);
// }

// main();

// const getName = () =>
//   new Promise<string>((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Ayush");
//     }, 2000);
//   });

// const getAdd = () =>
//   new Promise<string>((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Satna");
//     }, 3000);
//   });

// async function main() {
//   //   const name = await getName(); // 2 sec
//   //   const add = await getAdd(); // 3 sec

//   //   const result = await Promise.all([getName(), getAdd()]);

//   const [name, add] = await Promise.all([getName(), getAdd()]);

//   console.log({ name, add });
// }

// main();

console.log("A");

setTimeout(() => console.log("D"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("B");

// A
// B
// C
// D

// A -> D -> B -> C
