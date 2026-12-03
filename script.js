function stringChop(str, size) {
  // your code here
	 if (str === null) {
        return [];
    }
	const n= str.length; 
let arr=[];
	for(let i =0; i<n; i+=size){
		let c="";
		for(let j=i;j < i + size && j < n; j++){
			c+=str.charAt(j);
		}

		arr.push(c);
	}
	return arr;
}

// // Do not change the code below
const str = prompt("Enter String.");
const size = prompt("Enter Chunk Size.");
alert(stringChop(str, size));

