let thing = prompt("Are you wearing your school id ?? (yes/no) ");
thing = thing.toLowerCase();
if(thing=="yes"){
    document.writeln("Welcome to the event !!!");
}
else{
    document.writeln("Please show ur id...");
}

let stu = prompt("Are u a student ? (yes/no)");
stu = stu.toLowerCase();
let sen = prompt("Are u a senior citizen ? (yes/no)");
sen = sen.toLowerCase();

if(stu=="yes"||sen=="yes"){
    document.writeln("<br> U get a discount ok ...");
}
else{
    document.writeln("<br> Pay normal fare ok ...");
}

let score = prompt("Whats ur quiz score ??");
score = Number(score);
if (score>100){
     document.writeln("<br> invalid score...");
}
else if (score >89){
     document.writeln("<br> Excellent !!!");
}
else if (score >74){
     document.writeln("<br> Good job !!!");
}
else if (score >59){
     document.writeln("<br> U passed...");
}
else if (score >-1){
     document.writeln("<br> U need to review...");
}
else{
     document.writeln("<br> Invalid score...");
}

let promo = prompt("What promo do u want ? (A, B, C");
promo = promo.toUpperCase();

switch(promo){
    case "A":
        document.writeln("<br> 1GB for 1 day !!");
        break;
    case "B":
        document.writeln("<br> 5GB for 7 days !!");
        break;
    default:
        document.writeln("<br> 10Gb for 30 days !!");
}