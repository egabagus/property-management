<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::group(['prefix' => 'users'], function () {
        Route::get('/', [App\Http\Controllers\UserController::class, 'index'])->name('users.index');
        Route::get('/data', [App\Http\Controllers\UserController::class, 'data'])->name('users.data');
        Route::get('/add', [App\Http\Controllers\UserController::class, 'add'])->name('users.add');
        Route::post('/create', [App\Http\Controllers\UserController::class, 'create'])->name('users.create');
        Route::get('/edit/{id}', [App\Http\Controllers\UserController::class, 'edit'])->name('users.edit');
        Route::put('/update/{id}', [App\Http\Controllers\UserController::class, 'update'])->name('users.update');
        Route::delete('/delete/{id}', [App\Http\Controllers\UserController::class, 'delete'])->name('users.delete');
    });

    Route::group(['prefix' => 'roles'], function () {
        Route::get('/', [App\Http\Controllers\RoleController::class, 'index'])->name('roles.index');
        Route::get('/data', [App\Http\Controllers\RoleController::class, 'data'])->name('roles.data');
        Route::get('/add', [App\Http\Controllers\RoleController::class, 'add'])->name('roles.add');
    });

    Route::group(['prefix' => 'permissions'], function () {
        Route::get('/data', [App\Http\Controllers\PermissionController::class, 'data'])->name('permissions.data');
    });

    Route::group(['prefix' => 'developers'], function () {
        Route::get('/', [App\Http\Controllers\DeveloperController::class, 'index'])->name('developers.index');
        Route::get('/data', [App\Http\Controllers\DeveloperController::class, 'data'])->name('developers.data');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
