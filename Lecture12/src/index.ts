// ---------how to valodate single variable------

// import { userValidationSchema, type User } from "./utils.js";

// import { checkName } from "./utils.js";

// import { nameSchema } from "./utils.js";

// const name = " 2343 ";

// const response = nameSchema.safeParse(name);

// if (response.success) {
//   console.log(`${response.data}, it is a name`);
// } else {
//   console.log(response.error.issues[0]?.message);
// }

// ----Object validation----

// const user: User = {
//   name: "Ayuus    ",
//   age: -9,
//   email: "dev@ayushdhar.com   ",
// };

// const response = userValidationSchema.safeParse(user);

// if (response.success) {
//   console.log("Valided", response.data);
// } else {
//   response.error.issues.map((issuse) => console.log(issuse.message));
// }

console.log(Number("ccc"));
