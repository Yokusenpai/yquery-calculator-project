$(document).ready(function(){
    var result = 0;
    var prevEntry = 0;
    var operation = null;
    var currentEntry = '0';
    var currentEntry2 = '';
    updateScreen(result);

    $('.btn').on('click', function(evt){
        var buttonPressed = $(this).html();
        console.log(buttonPressed);
    
    if(buttonPressed === "C"){
        result = 0;
        currentEntry = '0';
        currentEntry2 = '';
    }else if(buttonPressed === 'CE'){
        currentEntry = '0';
        currentEntry2 = '';
    }else if(buttonPressed === 'back'){
        currentEntry = currentEntry.substring(0,currentEntry.length-1);
        currentEntry2 =  currentEntry2.substring(0,currentEntry2.length-1);
    }else if(buttonPressed === '+/-'){
        currentEntry*= -1;
        currentEntry2 = currentEntry;
    }else if(buttonPressed === '.'){
        currentEntry+= '.';
        currentEntry2+= '.';
    }else if(isNumber(buttonPressed)){
        if(currentEntry==='0'){
            currentEntry = buttonPressed;
        }else 
            currentEntry = currentEntry + buttonPressed;
            currentEntry2 = currentEntry2 + buttonPressed;
    }if(isOperator(buttonPressed)){
        prevEntry = parseFloat(currentEntry);
        operation = buttonPressed;
        currentEntry2 += buttonPressed;
        currentEntry = '';
    }else if(buttonPressed=== '%'){
        currentEntry = currentEntry/100;
        currentEntry2 = currentEntry;
    }else if(buttonPressed=== 'sqrt'){
        currentEntry = Math.sqrt(currentEntry);
        currentEntry2 = 'sqrt = ' + currentEntry;
    }else if(buttonPressed=== '1/x'){
        currentEntry = 1/currentEntry;
        currentEntry2 = '1/x ' + currentEntry;
    }else if(buttonPressed=== 'Pi'){
        currentEntry = Math.PI;
        currentEntry2 = 'Pi ' + currentEntry;
    }else if(buttonPressed=== '='){
        currentEntry= operate(prevEntry,currentEntry,operation);
        currentEntry2 += ' = ' + currentEntry;
        operation = null;
    }
    updateScreen(currentEntry);
    updateTinyScreen(currentEntry2);
});
});

updateScreen = function(displayValue){
    var displayValue = displayValue.toString();
    $('.screen').html(displayValue.substring(0,10));
};
updateTinyScreen = function(displayValue){
    var displayValue = displayValue.toString();
    $('.small-scr').html(displayValue);
}
isNumber = function(value){
    return !isNaN(value);
};
isOperator = function(value){
    return value === '/' || value === '*' || value === '+' || value === '-';
};

operate = function(a,b,operation){
    a = parseFloat(a);
    b = parseFloat(b);
    console.log(a,b,operation);
    if(operation === '+') return a+b;
    if(operation === '-') return a-b;
    if(operation === '*') return a*b;
    if(operation === '/') return a/b;
};