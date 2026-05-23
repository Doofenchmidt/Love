// tanggal otomatis
const dateDisplay =
    document.getElementById("dateDisplay");

const today = new Date();

dateDisplay.innerText =
    today.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });


// buka surat
function openLetter() {

    document
        .getElementById("envelopeWrapper")
        .classList.add("open");
}


// tutup surat
function closeLetter() {

    document
        .getElementById("envelopeWrapper")
        .classList.remove("open");
}