const button = document.getElementById("generateBtn");

button.addEventListener("click", function () {

    document.getElementById("qrcode").innerHTML = "";

    const subject = document.getElementById("subject").value;
    const section = document.getElementById("section").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    const data =
    "student.html?subject=" + subject +
    "&section=" + section +
    "&date=" + date +
    "&time=" + time;

    new QRCode(document.getElementById("qrcode"), data);

});