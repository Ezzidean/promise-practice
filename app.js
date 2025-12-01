let collector = [];

async function doThisFirst() {
  let resp = await fetch(`http://localhost:3000/api/flintstones?`);
  let respObj = await resp.json();

  collector.push("First");

  // let data = respObj.map((data) => data.age);
  // let count = respObj.length;
  // console.log(data);
  // console.log(count);
  return {
    //key value pairs
    //key:value
    data: respObj.map((data) => data.age),
    count: respObj.length,
  };
}

let first = await doThisFirst();

console.log(first);
