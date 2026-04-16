<?php

namespace App\Services;

use App\Models\Synonym;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class ParaphraseService
{
    public function paraphrase(string $text, string $level, string $mode): array
    {
        if ($mode === 'ai') {
            return $this->paraphraseWithGemini($text, $level);
        }

        return $this->paraphraseWithRuleBased($text, $level);
    }

    private function paraphraseWithRuleBased(string $text, string $level): array
    {
        $changes = [];

        // STEP 1: Manipulasi Struktur Kalimat (Tanpa Database)
        // Kita ubah dulu strukturnya sebelum masuk ke penggantian kata
        $text = $this->applyStructuralChanges($text, $changes);

        // STEP 2: Tokenisasi
        $words = explode(' ', $text);
        $outputWords = [];

        $thresholdMap = ['ringan' => 0.3, 'sedang' => 0.6, 'formal' => 1.0];
        $threshold = $thresholdMap[$level] ?? 0.6;

        $synonyms = Synonym::all()->pluck('kata_pengganti', 'kata_asli')->toArray();
        $replacedCount = 0;
        $totalWords = count($words);

        foreach ($words as $word) {
            // Bersihkan tanda baca untuk pengecekan DB
            $cleanWord = strtolower(preg_replace('/[[:punct:]]/', '', $word));
            // Simpan tanda baca aslinya (titik, koma, dsb)
            $punctuation = substr($word, strlen(preg_replace('/[[:punct:]]/', '', $word)));

            if (isset($synonyms[$cleanWord]) && ($replacedCount / $totalWords) < $threshold) {
                $replacement = $synonyms[$cleanWord];
                $finalWord = ctype_upper($word[0]) ? ucfirst($replacement) : $replacement;

                $outputWords[] = $finalWord . $punctuation;
                $changes[] = [
                    'kata_asli' => $cleanWord,
                    'kata_hasil' => $replacement
                ];
                $replacedCount++;
            } else {
                $outputWords[] = $word;
            }
        }

        // STEP 3: Injeksi Variasi Kalimat di Akhir
        $finalText = implode(' ', $outputWords);
        $finalText = $this->applyFinalTouches($finalText);

        return [
            'output_text' => $finalText,
            'changes' => $changes,
            'mode' => 'rule_based_smart'
        ];
    }

    /**
     * Mengubah pola kalimat menggunakan RegEx (Pattern Matching)
     */
    private function applyStructuralChanges(string $text, array &$changes): string
    {
        // Daftar pola: 'pola_regex' => 'pengganti'
        $patterns = [
            // Pola: "Sangat [kata]" menjadi "[kata] sekali"
            '/\bsangat (\w+)\b/i' => '$1 sekali',

            // Pola formal: "Banyak [kata]" menjadi "Berbagai [kata]"
            '/\bbanyak (\w+)\b/i' => 'berbagai $1',

            // Pola pasif/aktif sederhana: "melakukan [kata]an" menjadi "meng[kata]kan"
            '/\bmelakukan (\w+)an\b/i' => 'meng$1kan',

            // Pola: "dengan menggunakan" menjadi "melalui pemanfaatan"
            '/\bdengan menggunakan\b/i' => 'melalui pemanfaatan',
        ];

        foreach ($patterns as $pattern => $replacement) {
            // Kita track perubahannya manual jika ingin masuk ke daftar 'changes'
            if (preg_match($pattern, $text, $matches)) {
                // Catat perubahan untuk UI (opsional)
                $changes[] = [
                    'kata_asli' => $matches[0],
                    'kata_hasil' => str_replace(['$1'], [$matches[1] ?? ''], $replacement)
                ];
            }
            $text = preg_replace($pattern, $replacement, $text);
        }

        return $text;
    }

    /**
     * Menambahkan variasi kata penghubung/transisi
     */
    private function applyFinalTouches(string $text): string
    {
        // Variasi awalan kalimat jika teks cukup panjang
        $prefixes = [
            '/^Hasil/i' => 'Berdasarkan temuan, hasil',
            '/^Penelitian/i' => 'Studi ini menyatakan penelitian',
            '/ menunjukkan/i' => ' memberikan indikasi',
            '/ menyimpulkan/i' => ' menarik ringkasan bahwa',
        ];

        return preg_replace(array_keys($prefixes), array_values($prefixes), $text);
    }

    /**
     * Logika AI (Tetap dipertahankan sesuai kode awal Anda)
     */
    private function paraphraseWithGemini(string $text, string $level): array
    {
        $apiKey = env('GEMINI_API_KEY');
        $model = "gemini-1.5-flash";
        $endpoint = "https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent?key={$apiKey}";

        $prompt = "Tugas: Lakukan parafrase teks ilmiah berikut ke dalam Bahasa Indonesia yang sangat formal dan akademik.
                   Level perubahan: {$level}.
                   Aturan: Jangan memberikan kalimat pengantar atau penutup. Langsung berikan teks hasil parafrase saja.
                   Teks asli: \"{$text}\"";

        try {
            $response = Http::withHeaders(['Content-Type' => 'application/json'])->post($endpoint, [
                'contents' => [['parts' => [['text' => $prompt]]]]
            ]);

            if ($response->successful()) {
                $data = $response->json();
                $outputText = $data['candidates'][0]['content']['parts'][0]['text'] ?? null;
                if ($outputText) {
                    return [
                        'output_text' => trim($outputText),
                        'changes' => [],
                        'mode' => 'ai'
                    ];
                }
            }
        } catch (\Exception $e) {
            // Fallback ke rule-based jika API gagal
            return $this->paraphraseWithRuleBased($text, $level);
        }

        return $this->paraphraseWithRuleBased($text, $level);
    }
}
