"use strict";

// * * * *
// * * * *
// * * * *
// * * * *

function squareStarPattern(n) {
  if (n != 0 && n > 0) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j < n; j++) {
        row = row + "* ";
      }
      console.log(row);
    }
  } else {
    console.log("Please provide a valid no");
  }
}

squareStarPattern(0);

// *
// * *
// * * *
// * * * *

function pattern2(n) {
  if (n > 0 && n != 0) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j <= i; j++) {
        row = row + "* ";
      }
      console.log(row);
    }
  } else {
    console.log("please provide a valid no");
  }
}

pattern2(0);

// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

function pattern3(n) {
  if (n > 0 && n != 0) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j <= i; j++) {
        row += j + 1 + " ";
      }
      console.log(row);
    }
  } else {
    console.log("please provide a valid no");
  }
}

pattern3(-2);

// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5

function pattern4(n) {
  if (n > 0 && n != 0) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j <= i; j++) {
        row += i + 1 + " ";
      }
      console.log(row);
    }
  } else {
    console.log("please provide a valid no");
  }
}

pattern4(0);

// 1 2 3 4 5
// 1 2 3 4
// 1 2 3
// 1 2
// 1

function pattern5(n) {
  if (n <= 0) {
    console.log("please provide valid input");
    return;
  }
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i + 1; j++) {
      row += j + " ";
    }
    console.log(row);
  }
}

pattern5(0);

// * * * * *
// * * * *
// * * *
// * *
// *

function pattern6(n) {
  if (n <= 0) {
    console.log("please provide valid input");
    return;
  }

  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i + 1; j++) {
      row += "* ";
    }
    console.log(row);
  }
}

pattern6(0);

//         *
//       * *
//     * * *
//   * * * *
// * * * * *

function pattern7(n) {
  if (n <= 0) {
    console.log("please provide valid input");
    return;
  }

  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      if (j <= n - i) {
        row += "_";
      } else {
        row += "*";
      }
    }
    console.log(row);
  }
}

pattern7(0);

// 1
// 1 0
// 1 0 1
// 1 0 1 0
// 1 0 1 0 1

function pattern8(n) {
  if (n <= 0) {
    console.log("please provide valid input");
    return;
  }

  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      if (j % 2 != 0) {
        row += 1 + " ";
      } else {
        row += 0 + " ";
      }
    }
    console.log(row);
  }
}

pattern8(0);

// alternative approch

function pattern9(n) {
  if (n <= 0) {
    console.log("please provide valid input");
    return;
  }

  for (let i = 1; i <= n; i++) {
    let row = "";
    let toggle = 1;
    for (let j = 1; j <= i; j++) {
      row += toggle;
      toggle = toggle === 1 ? 0 : 1;
    }
    console.log(row);
  }
}

pattern9(0);

// IMPORTANT
// 1
// 0 1
// 0 1 0
// 1 0 1 0
// 1 0 1 0 1

function pattern10(n) {
  if (n <= 0) {
    console.log("please provide valid input");
    return;
  }

  let toggle=1;
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += toggle;
      toggle = toggle === 1 ? 0 : 1;
    }
    console.log(row);
  }
}

pattern10(5);
