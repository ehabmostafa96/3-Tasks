let age = 26;
let hasSecurityPass = true;
let isBlacklisted = false;
let clearanceLevel = 3;

if (isBlacklisted == true)
 {
    console.log("تم رفض الدخول: المستخدم محظور.");
}


else if (age < 18 || hasSecurityPass === false) {
    console.log("تم رفض الدخول: الشروط الأساسية غير مكتملة.");
}

else if (isBlacklisted=false && age > 18 && hasSecurityPass === true && clearanceLevel >= 4) {
    console.log("تم السماح بالدخول: صلاحية كاملة");
}

else if (isBlacklisted=false && age > 18 && hasSecurityPass === true && clearanceLevel == 2 || clearanceLevel == 3) {
    console.log("تم السماح بالدخول: صلاحية محدودة");
}

else if (isBlacklisted=false && age > 18 && hasSecurityPass === true && clearanceLevel == 1) {
    console.log("تم السماح بالدخول: صلاحية زائر فقط.");
}

let score = 78;
let attendance = 82;
let cheatingFlag = false;

if (cheatingFlag === true) {
    console.log("النتيجة: مستبعد بسبب الغش.");
}

else if (attendance < 60) {
    console.log("النتيجة: راسب بسبب انخفاض الحضور.");
}

else if (score <= 100 && score >= 90) {
    console.log("الدرجة A.");
}

else if (score < 90 && score >= 80) {
    console.log("الدرجة B.");
}

else if (score < 80 && score >= 70) { 
    console.log("الدرجة C.");
}

else if (score < 70 && score >= 60) {
    console.log("الدرجة D.");
}

else if (score < 60) {
    console.log("الدرجة F.");
}

else if (score >=70 && attendance >= 90)
{
    console.log("مؤهل للمتيز الأكاديمي.");
}


let userType = "premium";
let purchaseAmount = 1200;
let hasCoupon = true;

switch (userType) {
    case "guest":
        console.log(purchaseAmount);
        if (hasCoupon === true) {
            console.log(purchaseAmount*0.95);
        }
        break;

}

switch (userType) {
    case "regular":
        if (purchaseAmount <= 500)
        console.log(purchaseAmount*0.95);
        if (purchaseAmount <= 500 && hasCoupon === true)
            console.log(purchaseAmount*0.90);
        break;
}

switch (userType) {
    case "premium":
        if (purchaseAmount <= 500)
        console.log(purchaseAmount*0.90);
        if (purchaseAmount <= 500 && hasCoupon === true) 
            console.log(purchaseAmount*0.85);
    
        break;

  
    
default:
    break;
}   

if (purchaseAmount <= 1000  && hasCoupon === true) 
    console.log(purchaseAmount*0.80);

else if (purchaseAmount <= 1000 && !hasCoupon)
    console.log(purchaseAmount*0.80);

else 
    console.log(purchaseAmount);


