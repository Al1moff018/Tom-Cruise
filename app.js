const tomCruiseBirth = new Date(1962, 6, 3);
function getTomCruiseAge() {
    const today = new Date();
    let age = today.getFullYear() - tomCruiseBirth.getFullYear();
    const m = today.getMonth() - tomCruiseBirth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < tomCruiseBirth.getDate())) {
        age--;
    }
    return age;
}
const ageInput = document.getElementById("ageInput");
const checkBtn = document.getElementById("checkBtn");
const autoBtn = document.getElementById("autoBtn");
const result = document.getElementById("result");
function checkAge() {
    const userAge = parseInt(ageInput.value);
    const tomAge = getTomCruiseAge();
    if (userAge < 0) {
        result.innerHTML = `
            <p>Aldamang!</p>
            <img src="https://media.giphy.com/media/3og0IPxMM0erATueVW/giphy.gif" alt="Aldamang">
        `;
        return;
    }
    if (isNaN(userAge)) {
        result.innerHTML = `<p>Iltimos, yosh kiriting!</p>`;
        return;
    }
    if (userAge > tomAge) {
        result.innerHTML = `
            <p>Katta yosh kiritdingiz!</p>
            <img src="https://avatars.mds.yandex.net/get-znatoki-cover/879490/2a00000174961dc34f66896bf4348d7e8373/orig" alt="Bobo">
        `;
    } 
    else if (userAge < tomAge) {
        result.innerHTML = `
            <p>Kichkina yosh kiritdingiz!</p>
            <img src="https://avatars.mds.yandex.net/i?id=c7c2014d3191c37616725c95e8369b26_l-12991230-images-thumbs&n=13" alt="Tom Cruise yoshligida">
        `;
    } 
    else {
        result.innerHTML = `
            <p>Siz Tom Cruise Yoshini topdingiz!</p>
            <img src="https://i.imgur.com/8RKXAIV.jpeg" alt="Tom Cruise">
        `;
    }
}
function autoFillTomAge() {
    const tomAge = getTomCruiseAge();
    ageInput.value = tomAge;
    checkAge();
}
checkBtn.addEventListener("click", checkAge);
