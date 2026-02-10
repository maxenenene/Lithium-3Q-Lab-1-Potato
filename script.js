function calculate(){
    let pi =3.1415;
    let G = 6.6734e-11;

    let radius = parseFloat(document.getElementById("radius").value);
    let mass = parseFloat(document.getElementById("mass").value);

    let T = Math.sqrt((4*(pi**2)*(radius**3))/(G*mass));

    document.getElementById("result").textContent =
    "The time it would take a celestial body to orbit around a bigger celestial body is " + T;
}