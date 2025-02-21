<?php

namespace App\Http\Controllers\Api\Client;

use App\Models\Empresa;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class CompanyController extends Controller
{
   public function index()
{
    // Obtener el usuario autenticado
  // Filtrar las compañías según el user_id del usuario autenticado
  $userId = Auth::id();
    
  // Obtener todas las compañías que pertenecen a ese usuario
  $companies = Empresa::where('user_id', $userId)->get(['id', 'orden', 'nombre']);
  
  return response()->json($companies);
}
    
    
    public function store(Request $request){
    //validacion
    $data = new Empresa($request->all());
    if($request->urlfoto){
        $img = $request->urlfoto;
        //process
        $folderPath = "img/empresa/";
        $image_parts = explode(";base64,", $img);
        $image_type_aux = explode("image/", $image_parts[0]);
        $image_type = $image_type_aux[1];
        $image_base64 = base64_decode($image_parts[1]);
        $file = $folderPath . Str::slug($request->nombre) . '.' .$image_type;
        file_put_contents(public_path($file), $image_base64);

        $data->urlfoto = Str::slug($request->nombre) . '.' . $image_type;
    }
    
    $data->user_id = Auth::id();
    $data->save();
    return response()->json($data, 200);
    }
    public function show($id){
     $data = Empresa::find($id);
     return response()->json($data, 200);
    }
    public function update(Request $request, $id){
        $data = Empresa::find($id);
      //  $data->fill($request->all());
      
    $data->nombre = $request->nombre;
    $data->telefono = $request->telefono;
    $data->orden = $request->orden;
    $data->email = $request->email;
    $data->descripcion = $request->descripcion;
    $data->categoria_id = $request->categoria_id;
    $data->website = $request->website;
    $data->direccion = $request->direccion;
    $data->tiktok = $request->tiktok;
    $data->facebook= $request->facebook;
    $data->youtube = $request->youtube;


        if($request->urlfoto){
            $img = $request->urlfoto;
            //process
            $folderPath = "img/empresa/";
            $image_parts = explode(";base64,", $img);
            $image_type_aux = explode("image/", $image_parts[0]);
            $image_type = $image_type_aux[1];
            $image_base64 = base64_decode($image_parts[1]);
            $file = $folderPath . Str::slug($request->nombre) . '.' .$image_type;
            file_put_contents(public_path($file), $image_base64);
    
            $data->urlfoto = Str::slug($request->nombre) . '.' . $image_type;
        }
       
        
        $data->save();
     return response()->json($data, 200);
    }
    public function destroy($id){
     $data = Empresa::find($id);
     $data->delete();
     return response()->json("Deleted", 200);
    }
    
    }

