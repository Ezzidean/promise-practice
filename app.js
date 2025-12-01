function doThisFirst(data) {
  console.log("chain starts");
  collector.push("first");
  return {
    count: data.length,
    data: data.map((d) => d.age),
  };
}

function doThisSecond(data) {
  //console.log(collector.push(data.count));
  collector.push(data.count);
  return data.data;
}

function doThisThird(data) {
  collector.push(data);
}

function doThisFourth(data) {
  collector.push(data);
  console.log(collector);
  console.log("chain ends");
}

let collector = [];
console.log(fetch("http://localhost:3000/api/flintstones"));
fetch("http://localhost:3000/api/flintstones")
  .then((resp) => resp.json()) //return of this will be passed to doThisFirst
  .then((resp) => doThisFirst(resp)) //Question: How is doThisFirst being called?
  .then(doThisSecond)
  .then(doThisThird)
  .then(doThisFourth);

console.log("script ends");
