<?php

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\CustomerSubscriptionController;
use App\Http\Controllers\CanvasController;
use App\Http\Controllers\ClassroomController;
use App\Http\Controllers\MockupController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserDrawingController;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function (Request $request) {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'drawings' => $request->user()
            ? $request->user()->drawings()->latest()->get(['id', 'title', 'motif', 'data_url', 'updated_at'])
            : [],
        'classrooms' => $request->user()
            ? $request->user()->classrooms()->latest()->get()
            : [],
    ]);
});

Route::get('/dashboard', function (Request $request) {
    if ($request->user()?->is_admin) {
        return redirect()->route('admin.dashboard');
    }

    return redirect('/');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'verified', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
        Route::patch('/customers/{customer}/subscription', [CustomerSubscriptionController::class, 'update'])
            ->name('customers.subscription.update');
    });

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::post('/classrooms', [ClassroomController::class, 'store'])->name('classrooms.store');
    Route::post('/classrooms/join', [ClassroomController::class, 'join'])
        ->middleware('throttle:10,1')
        ->name('classrooms.join');
    Route::get('/classroom/{code}', [ClassroomController::class, 'show'])->name('classroom.show');
    Route::delete('/classroom/{code}', [ClassroomController::class, 'destroy'])->name('classroom.destroy');
    Route::post('/classroom/{code}/drawings', [ClassroomController::class, 'createDrawing'])->name('classroom.drawings.store');
});

Route::get('/canvas', [CanvasController::class, 'index'])->name('canvas');
Route::get('/canvas/{drawing}', [CanvasController::class, 'show'])->name('canvas.show');

Route::get('/mockup', [MockupController::class, 'index'])->name('mockup');
Route::get('/mockup/{drawing}', [MockupController::class, 'show'])
    ->whereNumber('drawing')
    ->name('mockup.show');

Route::middleware('auth')->prefix('api/user-drawings')->name('api.user-drawings.')->group(function () {
    Route::get('/', [UserDrawingController::class, 'index']);
    Route::post('/', [UserDrawingController::class, 'store']);
    Route::get('/{drawing}', [UserDrawingController::class, 'show']);
    Route::put('/{drawing}', [UserDrawingController::class, 'update']);
    Route::delete('/{drawing}', [UserDrawingController::class, 'destroy']);
    Route::put('/{drawing}/share', [UserDrawingController::class, 'updateShare']);
    Route::get('/{drawing}/collaborators', [UserDrawingController::class, 'getCollaborators']);
    Route::post('/{drawing}/collaborators', [UserDrawingController::class, 'addCollaborator']);
    Route::delete('/{drawing}/collaborators/{collaborator}', [UserDrawingController::class, 'removeCollaborator']);
});

require __DIR__.'/auth.php';
