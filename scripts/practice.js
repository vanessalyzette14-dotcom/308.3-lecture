// let line = "";
// for (let i = 0; i < 7; i++) {
//     line += "#";
//     console.log(line);
// }

const str = "Hello World";

for (const i in str) {
	if (str[i] == "l") {
		continue;
	}

	console.log(str[i]);
}

for (const c of str) {
	if (c == "l") {
		continue;
	}

	console.log(c);
}