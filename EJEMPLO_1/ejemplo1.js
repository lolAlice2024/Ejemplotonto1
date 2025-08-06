function ejecuta() {

	var a = "20";
	var b = 20.0;

	console.log("condicionales: ")
	if (a == b){
		console.log("son iguales y del mismo tipo");
	}
	if (a === b){
		console.log("son iguales y del mismo tipo");

	}else {
		console.log("son iguales pero de diferente tipo");
	}

	console.log("operaciones del mismo tipo");
	var suma = a + 2;
	console.log(suma);

	var suma = b + "cucu";
	console.log(suma);
	console.log("operaciones de distinto  tipo");
	console.log(a + b);

	console.log("comienzo de bucle:");
	for (var i = 0; i < 10; i++) {

		a = a + i;
		console.log(a);
	}
}