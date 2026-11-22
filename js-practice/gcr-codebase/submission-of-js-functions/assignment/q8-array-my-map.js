"use strict";

if (!Array.prototype.myMap) {
  Object.defineProperty(Array.prototype, "myMap", {
    configurable: true,
    writable: true,
    enumerable: false,
    value: function (callback, thisArgument) {
      if (typeof callback !== "function") {
        throw new TypeError("myMap expects a callback function.");
      }

      const sourceArray = this;
      const mappedArray = new Array(sourceArray.length);

      for (let index = 0; index < sourceArray.length; index += 1) {
        if (index in sourceArray) {
          mappedArray[index] = callback.call(thisArgument, sourceArray[index], index, sourceArray);
        }
      }

      return mappedArray;
    },
  });
}

console.log([1, 2, 3].myMap((number) => number * 2));
