<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Paraphrase;
use App\Models\ParaphraseDetail;
use App\Services\ParaphraseService;
use Illuminate\Http\Request;

class ParaphraseController extends Controller
{
    protected $paraphraseService;

    public function __construct(ParaphraseService $paraphraseService)
    {
        $this->paraphraseService = $paraphraseService;
    }

    public function index()
    {
        // Menggunakan get() agar mengembalikan array murni untuk tabel di frontend
        $history = Paraphrase::where('user_id', auth()->id())
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data'    => $history
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'input_text' => 'required|min:20',
            'level' => 'required',
            'mode' => 'required'
        ]);

        try {
            $result = $this->paraphraseService->paraphrase(
                $request->input_text,
                $request->level,
                $request->mode
            );

            $paraphrase = Paraphrase::create([
                'user_id'     => auth()->id(),
                'input_text'  => $request->input_text,
                'output_text' => $result['output_text'],
                'level'       => $request->level,
                'mode'        => $request->mode,
            ]);

            if (!empty($result['changes'])) {
                foreach ($result['changes'] as $change) {
                    ParaphraseDetail::create([
                        'paraphrase_id' => $paraphrase->id,
                        'kata_asli'     => $change['kata_asli'],
                        'kata_hasil'    => $change['kata_hasil'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'id'          => $paraphrase->id,
                    'output_text' => $result['output_text'],
                    'changes'     => $result['changes'] ?? [],
                    'mode'        => $request->mode
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }

    public function uploadTxt(Request $request)
    {
        $request->validate(['file' => 'required|mimes:txt|max:2048']);

        if ($request->file('file')) {
            $file = $request->file('file');
            $content = file_get_contents($file->getRealPath());
            return response()->json([
                'success' => true,
                'content' => $content,
                'message' => 'File berhasil dibaca'
            ]);
        }
        return response()->json(['success' => false, 'message' => 'Gagal mengunggah file'], 400);
    }

    public function show($id)
    {
        $paraphrase = Paraphrase::with('details')
            ->where('user_id', auth()->id())
            ->find($id);

        if (!$paraphrase) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan'], 404);
        }

        return response()->json(['success' => true, 'data' => $paraphrase]);
    }

    public function destroy($id)
    {
        $paraphrase = Paraphrase::where('user_id', auth()->id())->find($id);
        if (!$paraphrase) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan'], 404);
        }
        $paraphrase->delete();
        return response()->json(['success' => true, 'message' => 'Riwayat berhasil dihapus']);
    }
}
