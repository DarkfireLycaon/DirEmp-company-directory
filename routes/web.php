<?php

use Illuminate\Support\Facades\Route;
// use Spatie\Permission\Models\Role;

//$role = Role::create(['name' => 'admin']);
 // $role = Role::create(['name' => 'client']);


 Route::get('/{any}', function () {
     return view('app'); // Asegúrate de que 'app' es la plantilla con @vite()
 })->where('any', '.*');


 // En una migración para agregar la clave foránea `user_id` en `empresas`

