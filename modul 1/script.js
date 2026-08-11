//membuat canvas
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

//mulai buat garis
ctx.beginPath();

//titik awal garis
ctx.moveTo(0, 0);

//titik akhir garis
ctx.lineTo(200, 100);

//gambar garisnya
ctx.stroke();
