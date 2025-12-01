let collector = [];

async function dataCollector() {
  const resp = await fetch(`http://localhost:3000/api/flintstones?`);
  const respObj = await resp.json();

  collector.push("first");

  console.log("chain starts");

  return {
    data: respObj.map((d) => d.age),
    count: respObj.length,
    // console.log(count);
    // console.log(data);
  };
}
async function doThisSecond(data) {
  collector.push(data.count);
  console.log(data);
  return data.data;
}

async function doThisThird(data) {
  collector.push(data);
}
async function doThisFourth(data) {
  collector.push(data);
  console.log("collector at forth", collector);
}

let info = await dataCollector();
let second = await doThisSecond(info);
let third = await doThisThird(second);
let forth = await doThisFourth(third);

//TESTING SUITE
// console.log("Info is:", info);
// console.log("Second is:", second);
// console.log("third is:", third);
// console.log("forth is:", forth);

//console.log(fetch("http://localhost:3000/api/flintstones"));
//fetch("http://localhost:3000/api/flintstones");

console.log("script ends");
