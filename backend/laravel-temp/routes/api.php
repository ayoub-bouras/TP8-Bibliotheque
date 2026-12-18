<?php

use App\Http\Controllers\Api\LivreController;
use Illuminate\Support\Facades\Route;

Route::get('/livres', [LivreController::class, 'index']);
Route::post('/livres', [LivreController::class, 'store']);
Route::get('/livres/{livre}', [LivreController::class, 'show']);
Route::put('/livres/{livre}', [LivreController::class, 'update']);
Route::patch('/livres/{livre}', [LivreController::class, 'partialUpdate']);
Route::delete('/livres/{livre}', [LivreController::class, 'destroy']);
