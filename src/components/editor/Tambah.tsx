import { MapUtama, RakKegiatan } from '@/components/home/MapUtama';

/** The same folder as the front page, inside the workspace. */
export function Tambah() {
  return (
    <section className="kj-new scroll-thin" aria-label="Tambah kegiatan">
      <MapUtama>
        <h1>Tambah kegiatan</h1>
        <p>Satu berkas jadi satu formulir. Isian yang sudah ada tidak berubah.</p>
      </MapUtama>
      <h2>Atau mulai dari kegiatannya</h2>
      <RakKegiatan />
    </section>
  );
}
