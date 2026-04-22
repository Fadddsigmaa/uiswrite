<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    // 🔥 REGISTER
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        // JIKA VALIDASI GAGAL
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors'  => $validator->errors()
            ], 422);
        }

        // JIKA BERHASIL, SIMPAN USER BARU
        try {
            $user = User::create([
                'name'     => $request->name,
                'email'    => $request->email,
                'password' => Hash::make($request->password),
                'role'     => 'user', // Default role untuk pendaftar baru
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan server, silakan coba lagi.'
            ], 500);
        }

        // ✅ Hanya kembalikan field yang diperlukan, bukan seluruh model
        return response()->json([
            'success' => true,
            'message' => 'Registrasi berhasil, silakan login.',
            'user'    => [
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role,
            ]
        ], 201);
    }

    // 🔥 LOGIN
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        // ✅ Konsisten pakai Validator (bukan $request->validate) agar error formatnya sama
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors'  => $validator->errors()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        // CEK KREDENSIAL
        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email atau Password salah.'
            ], 401);
        }

        // BUAT TOKEN SANCTUM
        $token = $user->createToken('auth_token')->plainTextToken;

        // FORMAT RESPONSE INI YANG AKAN DITANGKAP OLEH REACT
        return response()->json([
            'success' => true,
            'token'   => $token,
            'user'    => [
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role, // Penting agar Admin Panel bisa terbuka
            ]
        ]);
    }

    // 🔥 LOGOUT
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Berhasil logout'
        ]);
    }

    // 🔥 GET USER INFO
    public function me(Request $request)
    {
        $user = $request->user();

        // ✅ Hanya kembalikan field yang aman, bukan seluruh model
        return response()->json([
            'id'    => $user->id,
            'name'  => $user->name,
            'email' => $user->email,
            'role'  => $user->role,
        ]);
    }
}
