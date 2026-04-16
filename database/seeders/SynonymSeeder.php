<?php

namespace Database\Seeders;

use App\Models\Synonym;
use Illuminate\Database\Seeder;

class SynonymSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['kata_asli' => 'metode', 'kata_pengganti' => 'metodologi'],
            ['kata_asli' => 'menggunakan', 'kata_pengganti' => 'memanfaatkan'],
            ['kata_asli' => 'penelitian', 'kata_pengganti' => 'studi'],
            ['kata_asli' => 'hasil', 'kata_pengganti' => 'temuan'],
            ['kata_asli' => 'signifikan', 'kata_pengganti' => 'bermakna'],
            ['kata_asli' => 'analisis', 'kata_pengganti' => 'pembedahan data'],
            ['kata_asli' => 'implementasi', 'kata_pengganti' => 'penerapan'],
            ['kata_asli' => 'observasi', 'kata_pengganti' => 'pengamatan'],
            ['kata_asli' => 'efektif', 'kata_pengganti' => 'mangkus'],
            ['kata_asli' => 'efisien', 'kata_pengganti' => 'sangkil'],
            ['kata_asli' => 'hipotesis', 'kata_pengganti' => 'dugaan sementara'],
            ['kata_asli' => 'variabel', 'kata_pengganti' => 'faktor'],
            ['kata_asli' => 'kualitatif', 'kata_pengganti' => 'deskriptif'],
            ['kata_asli' => 'kuantitatif', 'kata_pengganti' => 'numerik'],
            ['kata_asli' => 'literatur', 'kata_pengganti' => 'pustaka'],
            ['kata_asli' => 'referensi', 'kata_pengganti' => 'rujukan'],
            ['kata_asli' => 'argumentasi', 'kata_pengganti' => 'pendapat'],
            ['kata_asli' => 'evaluasi', 'kata_pengganti' => 'penilaian'],
            ['kata_asli' => 'inovasi', 'kata_pengganti' => 'pembaruan'],
            ['kata_asli' => 'identifikasi', 'kata_pengganti' => 'penelaahan'],
            ['kata_asli' => 'kontribusi', 'kata_pengganti' => 'sumbangsih'],
            ['kata_asli' => 'mekanisme', 'kata_pengganti' => 'tata kerja'],
            ['kata_asli' => 'paradigma', 'kata_pengganti' => 'kerangka berpikir'],
            ['kata_asli' => 'perspektif', 'kata_pengganti' => 'sudut pandang'],
            ['kata_asli' => 'relevan', 'kata_pengganti' => 'terkait'],
            ['kata_asli' => 'sistematika', 'kata_pengganti' => 'tata urutan'],
            ['kata_asli' => 'validasi', 'kata_pengganti' => 'pengesahan'],
            ['kata_asli' => 'estimasi', 'kata_pengganti' => 'perkiraan'],
            ['kata_asli' => 'komprehensif', 'kata_pengganti' => 'menyeluruh'],
            ['kata_asli' => 'fundamental', 'kata_pengganti' => 'mendasar'],
        ];

        foreach ($data as $item) {
            Synonym::updateOrCreate(['kata_asli' => $item['kata_asli']], $item);
        }
    }
}
