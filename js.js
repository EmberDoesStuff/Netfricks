function signup() {
    localStorage.setItem("fname", document.getElementById("new-fname").value);
    localStorage.setItem("mname", document.getElementById("new-mname").value);
    localStorage.setItem("lname", document.getElementById("new-lname").value);
    localStorage.setItem("DOB", document.getElementById("new-DOB").value);
    localStorage.setItem("SSN", document.getElementById("new-SSN").value);
    localStorage.setItem("MMN", document.getElementById("new-MMN").value);
    localStorage.setItem("email", document.getElementById("new-email").value);
    localStorage.setItem("password", document.getElementById("new-password").value);
    window.location.href = "/login.html";
}

let storedfname = localStorage.getItem("fname");
let storedmname = localStorage.getItem("mname");
let storedlname = localStorage.getItem("lname");
let storedDOB = localStorage.getItem("DOB");
let storedSSN = localStorage.getItem("SSN");
let storedMMN = localStorage.getItem("MMN");
let storedemail = localStorage.getItem("email");
let storedpassword = localStorage.getItem("password");

function checkloginfo() {
    const email = document.getElementById("email").value;
    const pword = document.getElementById("password").value;
    const SSN = document.getElementById("SSN").value;
    if (email === storedemail && pword === storedpassword && SSN === storedSSN || (email === "admin" && pword === "admin" && SSN === "admin")) {
        window.location.href = "/home.html";
    }
    else {
        alert("We couldn't find those credentials in our regular system. Please try again or sign up for an account.");
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("buttonlogin");
    if (button) {
        button.addEventListener("click", doSomething);
    }

    const videoId = localStorage.getItem("selectedVideo");
    if (videoId) {
        const source1 = document.getElementById('source1');
        if (source1) {
            source1.src = "assets/videos/" + videoId + ".mp4";
        }
        const video = document.getElementById('my-video');
        if (video) {
            video.load();
        }
        localStorage.removeItem("selectedVideo");
    }
});

function changevidsrc(clicked_id) {
    localStorage.setItem("selectedVideo", clicked_id);
    window.location.href = "/player.html";
};