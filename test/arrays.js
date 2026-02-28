arr = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"]
let passcounter = 0;
let failcounter = 0;
let skippasscounter = 0;
let passPercentage =0;
for (i in arr) {
    let status = arr[i]
    if (status == 'pass') {
        ++passcounter
    } else if (status == 'fail') {
        ++failcounter
    } else {
        ++skippasscounter;
    }
}

if (failcounter != 0) {
    passPercentage = (passcounter / arr.length) * 100 }


console.log("Total Tests : " + arr.length)
console.log("Passed :" + passcounter)
console.log("Failed :" + failcounter)
console.log("Skipped : " + skippasscounter)
console.log("pass rate : " + passPercentage+"%")

if (failcounter <= 2) {
    console.log("VERDICT: Minor failures. Review before release")
}

if (failcounter > 2) {
    console.log("VERDICT: BLOCK")
}

if (failcounter == 0 && skippasscounter == 0) {
    console.log("VERDICT: Ready for Release")
}



