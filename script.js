function calculateAttendance(){

let total = Number(document.getElementById("total").value);
let attended = Number(document.getElementById("attended").value);

if(total === 0){
    document.getElementById("result").innerText = "Enter valid numbers!";
    return;
}

let percentage = (attended/total)*100;
percentage = percentage.toFixed(2);

let message = "";

if(percentage >= 75){

    // How many classes can be bunked?
    let bunk = Math.floor((attended/0.75) - total);

    message = `✅ Safe! You can bunk ${bunk} more classes. 😎`;

}
else{

    // Classes needed to reach 75%
    let needed = Math.ceil((0.75*total - attended)/(1-0.75));

    message = `⚠️ Attend next ${needed} classes to reach 75%!`;
}

document.getElementById("result").innerText =
`Attendance: ${percentage}% 
${message}`;

}
