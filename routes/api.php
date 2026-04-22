<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
// Tambahkan import ini agar tidak error
use App\Http\Controllers\Api\ParaphraseController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected Routes (Harus Login)
Route::middleware('auth:sanctum')->group(function () {

    // Fitur Utama Parafrase & Riwayat
    // Sesuaikan dengan React (History.jsx memanggil /api/paraphrase)
    Route::get('/paraphrase', [ParaphraseController::class, 'index']);
    Route::post('/paraphrase', [ParaphraseController::class, 'store']);
    Route::get('/paraphrase/{id}', [ParaphraseController::class, 'show']);
    Route::delete('/paraphrase/{id}', [ParaphraseController::class, 'destroy']);

    // File Handling
    Route::post('/paraphrase/upload', [ParaphraseController::class, 'uploadTxt']);
    Route::get('/paraphrase/{id}/download', [ParaphraseController::class, 'downloadTxt']);

    // Admin Panel (Manajemen Sinonim)
    Route::get('/synonyms', 'App\Http\Controllers\Api\SynonymController@index');
    Route::post('/synonyms', 'App\Http\Controllers\Api\SynonymController@store');
    Route::delete('/synonyms/{id}', 'App\Http\Controllers\Api\SynonymController@destroy');

    // Auth & Profile
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});
