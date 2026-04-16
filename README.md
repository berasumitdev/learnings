Currying is a technique where a function with multiple arguments is transformed into a sequence of functions, each taking one argument at a time.

# Simple Example
function add(a, b) {
  return a + b;
}

add(2, 3); // 5

# Curried Version
function add(a) {
  return function (b) {
    return a + b;
  };
}

add(2)(3); // 5