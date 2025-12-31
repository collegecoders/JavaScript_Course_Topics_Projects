// Promise = JavaScript object that handles async operations
// 3 states: pending, resolved, rejected
//
// Syntax:
// new Promise((resolve, reject) => {
//     // async task
//     // resolve(result) → if successful
//     // reject(error)   → if failed
// });
//
// Methods:
// .then()    → success
// .catch()   → error
// .finally() → always runs (after then or catch)
//
// Example flow:
// prepareFood() → eatFood() → goToSchool()

function prepareFood() {
  let isFoodReady = true;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFoodReady) {
        resolve("Food is Prepared");
      } else {
        reject("Failed to prepare food");
      }
    }, 3000);
  });
}

function eatFood() {
  let isFoodEaten = false;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFoodEaten) {
        resolve("Food is Eaten");
      } else {
        reject("Didn't eat food");
      }
    }, 2000);
  });
}

function goToSchool() {
  let isSchoolOpen = true;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSchoolOpen) {
        resolve("went to school");
      } else {
        reject("school is closed today");
      }
    }, 1500);
  });
}
prepareFood()
  .then((value) => {
    console.log(value);
    return eatFood();
  })
  .then((value) => {
    console.log(value);
    return goToSchool();
  })
  .then((value) => {
    console.log(value);
    console.log("all promises resolved");
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("all promises resolved or rejected.");
  });
