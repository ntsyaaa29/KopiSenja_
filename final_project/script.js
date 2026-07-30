// script.js — Kopi Senja
// Menambahkan interaksi dasar di sisi klien.
// Catatan: back end/database belum terhubung, sehingga data form
// belum benar-benar tersimpan. Ganti bagian bertanda TODO ketika
// back end sudah siap.

document.addEventListener("DOMContentLoaded", function () {
  // 1. Tombol "Order Now" di halaman Home -> arahkan ke halaman Menu
  var orderNowBtn = document.querySelector(".animated-button");
  if (orderNowBtn) {
    orderNowBtn.addEventListener("click", function () {
      window.location.href = "menu.html";
    });
  }

  // 2. Tombol "Beli" di halaman Menu
  var orderButtons = document.querySelectorAll(".order-btn");
  orderButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".menu-item");
      var itemName = item ? item.querySelector("h3").textContent : "Produk";
      // TODO: ganti alert ini dengan pemanggilan API (mis. POST /api/cart)
      // begitu back end sudah tersedia.
      alert(
        '"' +
          itemName +
          '" ditambahkan ke pesanan.\n' +
          "(Fitur pemesanan penuh akan aktif setelah back end & database terhubung.)"
      );
    });
  });

  // 3. Validasi & feedback sederhana untuk form Contact, Sign In, Sign Up
  var forms = document.querySelectorAll(".contact-form, .auth-form");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var password = form.querySelector("#password");
      var confirm = form.querySelector("#confirm");

      if (password && confirm && password.value !== confirm.value) {
        alert("Konfirmasi kata sandi tidak sama. Silakan periksa kembali.");
        return;
      }

      // TODO: ganti blok ini dengan fetch() ke endpoint back end
      // (mis. POST /api/contact, /api/signin, /api/signup) ketika sudah siap.
      alert(
        "Form berhasil divalidasi di browser.\n" +
          "(Data belum tersimpan karena back end/database belum diimplementasikan.)"
      );
      form.reset();
    });
  });
});
