<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
// Menggunakan penulisan String agar tidak terjadi ParseError pada Class
Route::post('/login', 'App\Http\Controllers\Api\AuthController@login');

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/paraphrase/upload', 'App\Http\Controllers\Api\ParaphraseController@uploadTxt');
    Route::post('/logout', 'App\Http\Controllers\Api\AuthController@logout');
    Route::get('/me', 'App\Http\Controllers\Api\AuthController@me');

    // Fitur Parafrase
    Route::post('/paraphrase', 'App\Http\Controllers\Api\ParaphraseController@store');
    Route::get('/history', 'App\Http\Controllers\Api\ParaphraseController@index');
    Route::get('/paraphrase/{id}', 'App\Http\Controllers\Api\ParaphraseController@show');
    Route::delete('/paraphrase/{id}', 'App\Http\Controllers\Api\ParaphraseController@destroy');
    Route::get('/paraphrase/{id}/download', 'App\Http\Controllers\Api\ParaphraseController@downloadTxt');

});
