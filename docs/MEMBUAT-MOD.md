# Membuat Mod Minevex dengan Vex Loader

Minevex memakai file mod **JSON**. Vex Loader membaca file JSON, menyimpan daftar mod di browser, lalu menjalankan kode JavaScript dari mod yang diaktifkan.

## 1. Buat file mod

Buat file dengan ekstensi `.json`, misalnya `mod-pertamaku.json`.

Contoh struktur:

```json
{
  "id": "namamu.modpertama",
  "name": "Mod Pertamaku",
  "version": "1.0.0",
  "author": "Namamu",
  "description": "Mod percobaan",
  "enabled": false,
  "code": "api.notify('Halo dari mod!');"
}
```

## 2. Isi bagian penting

- `id`: ID unik; gunakan huruf, angka, titik, garis bawah, atau tanda minus.
- `name`: nama yang tampil di menu Mods.
- `version`: versi mod.
- `author`: pembuat mod.
- `description`: penjelasan singkat.
- `enabled`: gunakan `true` untuk mengaktifkan saat pertama diimpor, atau `false` untuk tetap nonaktif.
- `code`: kode JavaScript yang dijalankan Vex Loader.

## 3. API yang tersedia

Di dalam `code`, Vex Loader menyediakan objek `api`:

| API | Fungsi |
| --- | --- |
| `api.log(teks)` | Menulis pesan ke log Vex Loader. |
| `api.notify(teks)` | Menampilkan notifikasi di game. |
| `api.addMenuAction(label, callback)` | Menambahkan tombol aksi di bagian Aksi Mod. |
| `api.on(event, callback)` | Mendaftarkan callback untuk event mod. |
| `api.game.getWorldName()` | Mengambil nama dunia yang sedang aktif. |
| `api.game.getPlayerPosition()` | Mengambil posisi pemain `{x,y,z}`. |
| `api.game.getBlock(x,y,z)` | Membaca ID blok pada koordinat. |
| `api.game.setBlock(x,y,z,id)` | Mengubah ID blok pada koordinat valid. |

### Contoh mod dengan tombol

```js
api.log('Mod berhasil dimuat!');

api.addMenuAction('Info Dunia', () => {
  const world = api.game.getWorldName() || 'Belum masuk dunia';
  api.notify('Dunia: ' + world);
});
```

## 4. Pasang dan jalankan

1. Buka Minevex Launcher.
2. Tekan **MODS**.
3. Di bagian **Vex Loader**, tekan **Impor Mod JSON**.
4. Pilih file mod `.json`.
5. Tekan **Aktifkan** pada mod yang ingin dipakai.
6. Tekan **Muat Ulang Mod** agar mod dijalankan.

Untuk mematikan mod, tekan **Nonaktifkan**, lalu muat ulang launcher. Untuk menghapus mod, tekan **Hapus**.

## Peringatan keamanan

Kode mod berjalan di halaman Minevex dan **bukan sandbox**. Mod dapat mengakses halaman dan penyimpanan browser. Jangan mengimpor mod dari orang atau sumber yang tidak dipercaya. Jangan memasukkan password, token, atau data pribadi ke dalam mod.
