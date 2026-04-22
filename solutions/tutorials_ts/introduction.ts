//Create Method
function greet(name: string): string {
  return `Hello ${name}!`;
}

// Premitive Types
let isActive: boolean = true;
let decimal: number = 6;
let color: string = "Furkan";
const hugeNumber = BigInt(9007199254740991);
const ID: symbol = Symbol("id");

// TypeScript Type Safety
function add(a: string, b: number) {
  return a + b;
}
console.log(add("5", 3));

//Variable any tipinde yaratılır. Sonradan değiştirilebilir. Pek önerilmez.
let something;
something = "hello";
something = false;

let x: any = "Melis";
x = 0;

//undefined ve null kullanımı
function getUserName(id: number): string | null {
  return id === 1 ? "Furkan" : null;
}

//unknown kullanımı
function parse(data: unknown) {
  if (typeof data === "string") {
    console.log(data.toUpperCase);
  }
}

//never kullanımı. Nadiren ama hiç bir zaman ulaşılmaması gereken yerleri işaret eder.
function assertUnreachable(x: string) : never {
    throw new Error("Hata! gelmemen gereken yerdesin!")
}
// assertUnreachable("test");

//Opsiyon kullanım
function greetFirst(name?: string) : string {
    if (name) {
        return "Hello " + name;
    } else {
        return "Hello, stranger!";
    }
}

function greetSecond(name?: string) : string {
    return `Hello, ${name ? name : "stranger"}`
}

function greetThird(name?: string) : string {
    return `Hello, ${name || "stranger"}`
}

//Nullish Coalescing 
let val;
const value = val ?? "default";

// Optional chaining (?.)
interface Address {
    city: string;
    street?: string;
}

interface User {
    name: string;
    address?: Address;
}
let user1 : User = {name:"Melis"};
let user2: User = {name:"Furkan",address:{city:"NY", street:"123 TimeSquare St."}}

const street1 : string | undefined = user1?.address?.city;
console.log(street1);

const street2 : string | undefined = user2?.address?.city;
console.log(street2);


