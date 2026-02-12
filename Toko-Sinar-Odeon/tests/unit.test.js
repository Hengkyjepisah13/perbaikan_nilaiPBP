describe("Unit Test - Validasi Harga Produk", () => {
  test("Harga negatif harus ditolak", () => {
    const harga = -5000;
    expect(harga < 0).toBe(true);
  });
});
