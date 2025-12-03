


// YOSH_QISMI

let age = +prompt('Yoshingizni kiriting')

if (age <= 18) {
    alert('Siz halli oqishingiz keree jigar!')
} else if (age >= 50) {
    alert('Siz pensiyadasiz dam oling :)')
}
else {
    alert('Siz ishlashingiz kerak tezroq!')
}




// SOAT_QISMI

let soat = +prompt('Soat nechi bo‘ldi?');

if (soat >= 0 && vaqt <= 11)  {
    alert(`Hozir ertalabgi soat ${soat}`);
} 
else if (soat >= 12 && soat <= 17) {
    let yangiSoat = soat - 12;
    alert(`Hozir abedgi soat ${yangiSoat}`);
}
else if (soat >= 18 && soat <= 23) {
    let yangiSoat = soat - 12;
    alert(`Hozir kechki soat ${yangiSoat}`);
} else {
    alert('Dostim soat kiriting degandim, ha mayli!')
}
 



// ORTA_SON_QISMI

let a = +prompt('Son kirgizing!')
let b = +prompt('Ikkinchi soni kirgizing!')
let c = +prompt('Uchinchi soni kirgizing!')

if ((a>b  && a<c )|| (a>c && a<b)){
    alert(`O'rtancha son ${a}`)
}else if ((b>a  && b<c) || (b>c && b<a)){
    alert(`O'rtancha son ${b}`)
} else{
    alert(`O'rtancha son ${c}`)
}
