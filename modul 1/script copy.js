//membuat canvas
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

//mulai buat garis
ctx.beginPath();

//titik awal garis
ctx.moveTo(10, 10);

//titik akhir garis
ctx.lineTo(150, 250);

//gambar garisnya
ctx.stroke();
