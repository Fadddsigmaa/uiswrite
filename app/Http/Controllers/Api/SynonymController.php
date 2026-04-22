<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Synonym;
use Illuminate\Http\Request;

class SynonymController extends Controller
{
    public function index()
    {
        // Pastikan mengembalikan data yang benar
        return response()->json([
            'success' => true,
            'data' => Synonym::orderBy('kata_asli', 'asc')->get()
        ]);
    }

    public function store(Request $request)
    {
        // PERBAIKAN: Sesuaikan nama field dengan Model & Database
        $request->validate([
            'kata_asli' => 'required|string',
            'kata_pengganti' => 'required|string' // Ubah dari kata_sinonim ke kata_pengganti
        ]);

        // Simpan data
        $synonym = Synonym::create([
            'kata_asli' => $request->kata_asli,
            'kata_pengganti' => $request->kata_pengganti,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Kata berhasil ditambahkan',
            'data' => $synonym
        ]);
    }

    public function destroy($id)
    {
        $synonym = Synonym::find($id);
        if (!$synonym) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan'], 404);
        }

        $synonym->delete();
        return response()->json(['success' => true, 'message' => 'Kata berhasil dihapus']);
    }
}
