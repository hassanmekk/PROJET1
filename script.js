function salutation(name) {
  return "  مرحبا بك في نظام التنقيط " + name + " مرحبا ";
}

function note(a, b, c) {
  let sum = a + b + c;
  let average = sum / 3;
  return { sum: sum, average: average };
}

function checkresultat(average) {
  if (average >= 10) {
    return " ناجح ";
  } else {
    return " راسب ";
  }
}
let username = prompt(" ادخل اسمك ");
let not1 = Number(prompt(" ادخل النقطة الاولى "));
let not2 = Number(prompt(" ادحل التانية "));
let not3 = Number(prompt(" ادخل التالتة "));
console.log(salutation(username));
let resultat = note(not1, not2, not3);
console.log("المجموع " + resultat.sum);
console.log(" لمعدل " + resultat.average.toFixed(2));
console.log(checkresultat(" النتيجة ") + resultat.average);
