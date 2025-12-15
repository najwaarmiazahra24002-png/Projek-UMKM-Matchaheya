$(document).ready(function () {

  // Event 1: Hover gambar (zoom in / out)
  $(".galeri-img").hover(
    function () {
      $(this).css({
        transform: "scale(1.05)",
        transition: "0.3s ease",
        cursor: "pointer"
      });
    },
    function () {
      $(this).css("transform", "scale(1)");
    }
  );

  // Event 2: Klik gambar → tampilkan nama produk
  $(".galeri-img").click(function () {
    const nama = $(this).data("nama");
    $(this).next(".nama-produk").text(nama);
  });

});
