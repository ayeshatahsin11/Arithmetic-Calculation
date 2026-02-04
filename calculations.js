// all calculative functions


const display = document.getElementById("display")

function handleOperation(input) {
    // যদি ডিসপ্লেতে শুধু '0' থাকে, তবে সেটা সরিয়ে নতুন ইনপুট বসাবে
    if (display.value === "0") {
        display.focus()
        display.value = input;
    } else {
        display.focus()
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
    // কার্সর বা সিলেকশন কোথায় আছে তা খুঁজে বের করা
    const start = display.selectionStart;
    const end = display.selectionEnd;

    // যদি কিছু সিলেক্ট করা না থাকে (শুধু কার্সর এক জায়গায় থাকে)
    if (start === end) {
        // কার্সরের ঠিক আগের অক্ষরটি ডিলিট করবে
        display.value = display.value.substring(0, start - 1) + display.value.substring(end);
        
        // ডিলিট করার পর কার্সরটিকে সঠিক জায়গায় সেট করা
        display.setSelectionRange(start - 1, start - 1);
    } else {
        // যদি মাউস দিয়ে টেনে কিছু অংশ সিলেক্ট করা থাকে, তবে পুরো সিলেক্টেড অংশ ডিলিট হবে
        display.value = display.value.substring(0, start) + display.value.substring(end);
        
        // কার্সরটিকে সিলেকশনের শুরুতে ফিরিয়ে আনা
        display.setSelectionRange(start, start);
    }

    // যদি সব ডিলিট হয়ে যায়, তবে ডিফল্ট '0' বসানো
    if (display.value === "") {
        display.value = "0";
    }
    
    // ডিসপ্লেতে ফোকাস ধরে রাখা যাতে ডিলিট করার পর কার্সর দেখা যায়
    display.focus();
}

