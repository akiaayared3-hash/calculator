// doom elements

let hour = document.querySelector(".houre");
let minutes = document.querySelector(".minutes");

let display = document.querySelector(".value");
let acEl = document.querySelector(".ac");
let circle = document.querySelector(".circle");
let percentage = document.querySelector(".percentage");

let addition = document.querySelector(".addition");
let subtraction = document.querySelector(".subtraction");
let multiplication = document.querySelector(".multiplication");
let division = document.querySelector(".division");
let equal = document.querySelector(".equal");
let decimal = document.querySelector(".decimal");
let numberZero = document.querySelector(".number-0");

let numberOne = document.querySelector(".number-1");
let numberTwo = document.querySelector(".number-2");
let numberThree = document.querySelector(".number-3");
let numberFour = document.querySelector(".number-4");
let numberFive = document.querySelector(".number-5");
let numberSix = document.querySelector(".number-6");
let numberSeven = document.querySelector(".number-7");
let numberEight = document.querySelector(".number-8");
let numberNine = document.querySelector(".number-9");

const numberArray = [
  numberZero,
  numberOne,
  numberTwo,
  numberThree,
  numberFour,
  numberFive,
  numberSix,
  numberSeven,
  numberEight,
  numberNine,
];

// variable

let valueStrInMemory = null;
let operatorInMemory = null;


let getValue = () => display.textContent.split(",").join("");

const getValueAsNum = () => {
  return parseFloat(getValue());
};

const setStrAsValue = (valueStr) => {
  if (valueStr[valueStr.length - 1] === ".") {
    display.textContent += ".";
    return;
  }
  const [wholeNumStr, decimalStr] = valueStr.split(".");
  if (decimalStr) {
    display.textContent =
      parseFloat(wholeNumStr).toLocaleString() + "." + decimalStr;
  } else {
    display.textContent = parseFloat(wholeNumStr).toLocaleString();
  }
};



// add event listener number and decimal

const handleNumberClicks = (numStr) => {
  const currentDisplayStr = getValue();
  if (currentDisplayStr === "0") {
    setStrAsValue(numStr);
  } else {
    setStrAsValue(currentDisplayStr + numStr);
  }
};

const getResultOfOperationAsStr = () => {
  const currentValueNum = getValueAsNum();

  const valueNumInMemory = parseFloat(valueStrInMemory);

  let newValueNum;

if (operatorInMemory === "addition") {
  newValueNum = valueNumInMemory + currentValueNum;
} else if (operatorInMemory === "subtraction") {
  newValueNum = valueNumInMemory - currentValueNum;
} else if (operatorInMemory === "multiplication") {
  newValueNum = valueNumInMemory * currentValueNum;
} else if (operatorInMemory === "division") {
  newValueNum = valueNumInMemory / currentValueNum;
}
return newValueNum.toString()
}



const handleOperatorClick = (operation) => {
 const currentValueStr = getValueAsNum();

 if(!valueStrInMemory) {
  valueStrInMemory = currentValueStr;
  operatorInMemory = operation;
  setStrAsValue('0')
  return
 }
 valueStrInMemory = getResultOfOperationAsStr();
  operatorInMemory = operation;
  setStrAsValue('0')
  
}






// add eventlistener function

acEl.addEventListener("click", () =>{
    setStrAsValue('0')
    valueStrInMemory = null;
    operatorInMemory = null;
})

percentage.addEventListener("click", () => {
    const currentValueNum = getValueAsNum();
    const newValueAsNum = currentValueNum / 100;
    setStrAsValue(newValueAsNum.toString())
    valueStrInMemory = null;
    operatorInMemory = null;
})
 
circle.addEventListener('click', () => {
    const currentValueNum = getValueAsNum();
    const currentValueStr = getValue();

    if(currentValueStr === '-0') {
        setStrAsValue('0')
        return 
    }

    if (currentValueNum >= 0) {
        setStrAsValue('-' + currentValueNum)
    }
    else {
        setStrAsValue(currentValueStr.substring(1))
    }
})

// add eventlistener to operators.

addition.addEventListener('click', () => {
    handleOperatorClick('addition')
})

subtraction.addEventListener("click", () => {
  handleOperatorClick("subtraction");
});

multiplication.addEventListener("click", () => {
  handleOperatorClick("multiplication");
});

division.addEventListener("click", () => {
  handleOperatorClick("division");
});

equal.addEventListener("click", () => {
  if (valueStrInMemory) {
   setStrAsValue(getResultOfOperationAsStr());
   valueStrInMemory = null;
   operatorInMemory = null
  }
})

// add event listeners numbers and buttons

for (let i = 0; i < numberArray.length; i++) {
  const numberEl = numberArray[i];
  numberEl.addEventListener("click", () => {
    handleNumberClicks(i.toString());
  });
}

decimal.addEventListener("click", () => {
  const currentDisplayStr = getValue();

  if (!currentDisplayStr.includes(".")) {
    setStrAsValue(currentDisplayStr + ".");
    display.textContent = currentDisplayStr + ".";
  }
});

// setup time
let updateTime = () => {
  const currentTime = new Date();

  let currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();

  if (currentHour > 12) {
    currentHour -= 12;
  }

  hour.textContent = currentHour.toString();
  minutes.textContent = currentMinute.toString().padStart(2, '0')
};

setInterval(updateTime, 1000);
updateTime();


console.log(updateTime);