// all calculative functions


const display = document.getElementById("display")

function handleOperation(input) {
    // যদি ডিসপ্লেতে শুধু '0' থাকে, তবে সেটা সরিয়ে নতুন ইনপুট বসাবে
    if (display.value === "0") {
        display.value = input;
    } else {
        display.value += input;
    }
}

function handleClear(){
    display.value = "0" ;
}


   function handleEvaluate() {
    try {
        // বর্তমান যে ম্যাথটা স্ক্রিনে আছে সেটা সেভ করে রাখা
        let expression = display.value;
        
        // রেজাল্ট বের করা
        let result = eval(expression);
        
        // স্ক্রিনে আগের ম্যাথ + নতুন লাইনে রেজাল্ট দেখানো
        display.value = expression + "\n= " + result;
    } catch (error) {
        display.value = "Syntax Error";
    }
}


// no need to create seperate mathematical operating funcitons cause eval() = evaluates ; it's a built in func that can do any kinda calculations.


function handleDelete() {
    // ডিসপ্লের বর্তমান ভ্যালু যদি '0' বা 'Error' হয়, তবে কিছু করার দরকার নেই
    if (display.value === "0" || display.value === "Syntax Error") {
        return;
    }

    // slice(0, -1) মানে হলো প্রথম থেকে শুরু করে একদম শেষের আগেরটি পর্যন্ত রাখা
    display.value = display.value.slice(0, -1);

    // যদি ডিলিট করতে করতে ডিসপ্লে একদম খালি হয়ে যায়, তবে আবার '0' বসিয়ে দিবে
    if (display.value === "") {
        display.value = "0";
    }
}