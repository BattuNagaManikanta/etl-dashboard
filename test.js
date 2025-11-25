const base = new Date();
console.log(base);


const d = new Date(base);

console.log(d);

console.log(d.setDate(base.getDate()-1));

console.log(d.toISOString());

 
