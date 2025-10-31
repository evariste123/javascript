let a=[10,20,30,40];
let t=a.reduce((sum,a)=>sum+a,0);
console.log(t);
//.some
let b=[1,2,3,-4];
let c=b.some(a=>a<0);
console.log(c);
//.every
let d=[60,70,100];
let e=d.every(d=>d>=50);
console.log(e);
//.flat
let r=[1,[2,3],[4,[5,6]]];
let w=r.flat(2);
console.log(w);
//.map
let wo=["hello"];
let y=wo.map(wo=>wo.toUpperCase());
console.log(y);
let l=y.map(wo=>wo.toLowerCase());
console.log(l);
//.slice
let g=[1,2,3];
let copy1=g.slice();
let copy2=[...g];
copy1.push(4);
console.log(copy1);
console.log(g);
//.reduce
let k=[10,20,30,40];
let j=k.reduce((sum,k)=>sum+k,0);
let average=j/k.length;
console.log("the sum=",j);
console.log("the average=",average);
//.filter and .map
let h=[1,2,3];
let p=h
.filter(k=>k%2===0)
.map(k=>k*2);
console.log(p);
console.log(h);
//.some
let u=["apple","Banana","Mongo"];
let s="banana";
let v=u.some(u=>u.toLowerCase()===s.toLowerCase());
console.log(v);
//.key and .values
let person=["name","age","country"];
let person1=["jean",30,"rwanda"];
console.log(Object.keys(person));
console.log(Object.values(person));
let student=["country"];
delete student.country;
console.log(student.country);
//.this
let Car={brand:"honda",
ShowBrand:function(){
console.log("my brand is "+this.brand);
}};
Car.ShowBrand();
let per={names:"eva",age:"20",country:"burundi"};
//.fromEntries
let arrPairs=[["Name","eva"],["Age",20]];  
let Obj=Object.fromEntries(arrPairs);
console.log(Obj);
 