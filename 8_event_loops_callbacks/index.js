function fetchData(callback) {
  setTimeout(() => {
    callback(null, "Data fetched!");
  }, 1000);
}
function handleResult(error, data) {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Data:", data);
  }
}
fetchData(handleResult);
console.log("First");
setTimeout(() => {
  console.log("Second (timeout, event loop)");
}, 0);
Promise.resolve().then(() => {
  console.log("Third (Promise, microtask)");
});
console.log("Fourth");
