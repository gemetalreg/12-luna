const card = "4561-2612-1234-5464";

function isLuna(str) {
  const nums = str
    .replaceAll("-", "")
    .split("")
    .map((el) => parseInt(el));

  const lunaNums = nums.map((num, i) => {
    if (i % 2 == 0) {
      const doubleNum = num * 2;
      if (doubleNum > 9) {
        return doubleNum - 9;
      } else {
        return doubleNum;
      }
    } else {
      return num;
    }
  });

  const lunaNumsSum = lunaNums.reduce((acc, el) => acc + el, 0);
  return lunaNumsSum % 10 === 0;
}

console.log(isLuna(card));
