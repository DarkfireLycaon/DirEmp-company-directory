<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FrontController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Admin\EmpresaController;
use App\Http\Controllers\Api\Client\CompanyController;
use App\Http\Controllers\Api\Admin\CategoriaController;


Route::prefix('v1')->group(function(){
//////// PUBLIC

Route::get('/public/company/{quantity}', [FrontController::class, 'empresas']);
Route::post('/public/companies/search', [FrontController::class, 'search']);
Route::get('/public/categories', [FrontController::class, 'categorias']);
Route::get('/public/categories/{slug}', [FrontController::class, 'categoria']);
Route::post('public/company/{companyId}/increment-visits', [FrontController::class, 'incrementVisits']);

Route::get('public/company/{companyId}/comments', [FrontController::class, 'index']);
Route::post('public/company/{companyId}/comments', [FrontController::class, 'store']);
Route::put('public/company/comments/{id}', [FrontController::class, 'update']);
Route::delete('public/company/{companyId}/comments/{commentId}', [FrontController::class, 'destroy']);




//login

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);
 Route::post('/auth/logout', [AuthController::class, 'logout']);

    ////////// PRIVATE ROUTES (Require Authentication)
    Route::middleware('auth:sanctum')->group(function () {
        // Rol client
        Route::apiResource('/client/company', CompanyController::class);

        // Rol admin
        Route::apiResource('/admin/user', UserController::class);
        Route::apiResource('/admin/category', CategoriaController::class);
        Route::apiResource('/admin/company', EmpresaController::class);


    });
});



